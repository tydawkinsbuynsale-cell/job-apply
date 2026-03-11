// Content script for LinkedIn automation
let isRunning = false;
let settings = null;
let appliedJobs = new Set();
let stats = { applied: 0, failed: 0, total: 0 };

// Listen for messages from popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'start') {
    startAutomation();
    sendResponse({ success: true });
  } else if (message.action === 'stop') {
    stopAutomation();
    sendResponse({ success: true });
  }
  return true;
});

// Start the automation process
async function startAutomation() {
  if (isRunning) return;
  
  isRunning = true;
  console.log('🚀 LinkedIn Auto-Apply started');
  
  // Load settings and applied jobs history
  await loadData();
  
  // Update status in popup
  updatePopupStatus('running');
  
  // Start processing jobs
  await processJobs();
}

// Stop automation
function stopAutomation() {
  isRunning = false;
  console.log('⏹️ LinkedIn Auto-Apply stopped');
  updatePopupStatus('stopped');
}

// Load settings and data from storage
async function loadData() {
  try {
    const result = await chrome.storage.local.get(['settings', 'appliedJobs', 'stats']);
    settings = result.settings || {};
    appliedJobs = new Set(result.appliedJobs || []);
    stats = result.stats || { applied: 0, failed: 0, total: 0 };
    
    // Reset daily stats if it's a new day
    const lastReset = result.lastReset || new Date().toDateString();
    if (lastReset !== new Date().toDateString()) {
      stats = { applied: 0, failed: 0, total: 0 };
      await chrome.storage.local.set({ 
        stats, 
        lastReset: new Date().toDateString() 
      });
    }
  } catch (error) {
    console.error('Error loading data:', error);
  }
}

// Main job processing loop
async function processJobs() {
  while (isRunning && stats.applied < settings.dailyLimit) {
    try {
      const jobCards = getJobCards();
      
      if (jobCards.length === 0) {
        console.log('No job cards found, waiting...');
        await sleep(3000);
        continue;
      }
      
      for (const jobCard of jobCards) {
        if (!isRunning || stats.applied >= settings.dailyLimit) break;
        
        const jobId = getJobId(jobCard);
        
        // Skip if already applied
        if (appliedJobs.has(jobId)) {
          console.log(`Skipping job ${jobId} - already applied`);
          continue;
        }
        
        // Click on job card to view details
        jobCard.click();
        await sleep(2000);
        
        // Check if Easy Apply button exists
        const easyApplyBtn = findEasyApplyButton();
        
        if (!easyApplyBtn && settings.easyApplyOnly) {
          console.log(`Skipping job ${jobId} - no Easy Apply`);
          continue;
        }
        
        if (easyApplyBtn) {
          const success = await applyToJob(easyApplyBtn, jobId);
          
          if (success) {
            stats.applied++;
            appliedJobs.add(jobId);
            console.log(`✅ Applied to job ${jobId} (${stats.applied}/${settings.dailyLimit})`);
          } else {
            stats.failed++;
            console.log(`❌ Failed to apply to job ${jobId}`);
          }
          
          // Save progress
          await saveProgress();
          updatePopupStats();
          
          // Random delay between applications
          const delay = (settings.delayTime || 5) * 1000;
          const randomDelay = delay + Math.random() * 2000;
          await sleep(randomDelay);
        }
      }
      
      // Try to go to next page
      if (isRunning && stats.applied < settings.dailyLimit) {
        const nextPageSuccess = await goToNextPage();
        if (!nextPageSuccess) {
          console.log('No more pages available');
          break;
        }
        await sleep(3000);
      }
      
    } catch (error) {
      console.error('Error in job processing:', error);
      await sleep(5000);
    }
  }
  
  // Automation complete
  if (isRunning) {
    console.log(`✨ Completed! Applied to ${stats.applied} jobs.`);
    stopAutomation();
  }
}

// Get all job cards on the page
function getJobCards() {
  const selectors = [
    '.jobs-search-results__list-item',
    '.job-card-container',
    'li.jobs-search-results__list-item'
  ];
  
  for (const selector of selectors) {
    const cards = Array.from(document.querySelectorAll(selector));
    if (cards.length > 0) return cards;
  }
  
  return [];
}

// Extract job ID from job card
function getJobId(jobCard) {
  const jobIdAttr = jobCard.getAttribute('data-job-id') || 
                   jobCard.getAttribute('data-occludable-job-id');
  
  if (jobIdAttr) return jobIdAttr;
  
  // Try to get from ID attribute
  const id = jobCard.id;
  if (id) return id;
  
  // Fallback: use text content hash
  return hashCode(jobCard.textContent);
}

// Find Easy Apply button
function findEasyApplyButton() {
  const selectors = [
    '.jobs-apply-button',
    'button[aria-label*="Easy Apply"]',
    'button.jobs-apply-button',
    'button:has-text("Easy Apply")'
  ];
  
  for (const selector of selectors) {
    const btn = document.querySelector(selector);
    if (btn && btn.textContent.includes('Easy Apply')) {
      return btn;
    }
  }
  
  // Try finding by text content
  const buttons = Array.from(document.querySelectorAll('button'));
  return buttons.find(btn => btn.textContent.trim() === 'Easy Apply');
}

// Apply to a job
async function applyToJob(easyApplyBtn, jobId) {
  try {
    // Click Easy Apply button
    easyApplyBtn.click();
    await sleep(2000);
    
    // Handle multi-step application modal
    let attempts = 0;
    const maxAttempts = 10;
    
    while (attempts < maxAttempts) {
      const nextBtn = findButton(['Next', 'Review', 'Submit', 'Submit application']);
      
      if (!nextBtn) {
        // Check if we need to close the modal (application complete)
        const closeBtn = document.querySelector('[aria-label="Dismiss"]');
        if (closeBtn) {
          closeBtn.click();
          return true;
        }
        break;
      }
      
      // Fill any visible form fields
      await fillFormFields();
      
      // Check if it's the submit button
      const btnText = nextBtn.textContent.trim().toLowerCase();
      if (btnText.includes('submit')) {
        nextBtn.click();
        await sleep(3000);
        
        // Close success modal if present
        const doneBtn = findButton(['Done', 'Dismiss']);
        if (doneBtn) doneBtn.click();
        
        return true;
      }
      
      // Click next/review
      nextBtn.click();
      await sleep(1500);
      attempts++;
    }
    
    // If we couldn't complete - close modal and mark as failed
    const closeBtn = document.querySelector('[aria-label="Dismiss"]');
    if (closeBtn) closeBtn.click();
    
    return false;
  } catch (error) {
    console.error('Error applying to job:', error);
    return false;
  }
}

// Fill form fields automatically
async function fillFormFields() {
  // Look for common form fields and fill them
  const inputs = document.querySelectorAll('input[type="text"], input[type="tel"], textarea');
  
  for (const input of inputs) {
    if (input.value) continue; // Skip if already filled
    
    const label = input.getAttribute('aria-label') || input.getAttribute('placeholder') || '';
    const labelLower = label.toLowerCase();
    
    // Phone number
    if (labelLower.includes('phone') || labelLower.includes('mobile')) {
      // User would need to configure this
      input.value = 'Your phone number';
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
    }
  }
  
  // Handle radio buttons and checkboxes for common questions
  const radioButtons = document.querySelectorAll('input[type="radio"]');
  for (const radio of radioButtons) {
    const label = radio.closest('label')?.textContent || '';
    
    // Answer "Yes" to work authorization questions
    if (label.toLowerCase().includes('authorized') && label.toLowerCase().includes('yes')) {
      radio.click();
    }
  }
}

// Find button by text content
function findButton(textOptions) {
  const buttons = Array.from(document.querySelectorAll('button'));
  
  for (const text of textOptions) {
    const btn = buttons.find(b => b.textContent.trim().toLowerCase().includes(text.toLowerCase()));
    if (btn) return btn;
  }
  
  return null;
}

// Go to next page of results
async function goToNextPage() {
  const nextBtn = document.querySelector('[aria-label="View next page"]') ||
                 document.querySelector('button[aria-label*="next"]') ||
                 document.querySelector('.artdeco-pagination__button--next');
  
  if (nextBtn && !nextBtn.disabled) {
    nextBtn.click();
    return true;
  }
  
  return false;
}

// Save progress to storage
async function saveProgress() {
  try {
    await chrome.storage.local.set({
      appliedJobs: Array.from(appliedJobs),
      stats: stats
    });
  } catch (error) {
    console.error('Error saving progress:', error);
  }
}

// Update popup with current stats
function updatePopupStats() {
  chrome.runtime.sendMessage({
    action: 'updateStats',
    stats: stats
  });
}

// Update popup status
function updatePopupStatus(status) {
  chrome.runtime.sendMessage({
    action: 'updateStatus',
    status: status
  });
}

// Utility: Sleep function
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Utility: Simple hash function
function hashCode(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return hash.toString();
}

// Initialize
console.log('LinkedIn Auto-Apply content script loaded');
