// DOM Elements
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const resetBtn = document.getElementById('resetBtn');
const historyBtn = document.getElementById('historyBtn');
const statusBadge = document.getElementById('statusBadge');
const appliedCount = document.getElementById('appliedCount');
const remainingCount = document.getElementById('remainingCount');
const successRate = document.getElementById('successRate');

// Slider value displays
const dailyLimitSlider = document.getElementById('dailyLimit');
const dailyLimitValue = document.getElementById('dailyLimitValue');
const delayTimeSlider = document.getElementById('delayTime');
const delayTimeValue = document.getElementById('delayTimeValue');

// Default settings
const defaultSettings = {
  jobCategories: 'Software Engineer, Developer',
  location: '',
  experienceLevel: {
    entry: true,
    associate: true,
    mid: true,
    senior: false
  },
  jobType: {
    fullTime: true,
    partTime: false,
    contract: false,
    internship: false
  },
  workLocation: {
    remote: true,
    hybrid: true,
    onsite: false
  },
  dailyLimit: 50,
  delayTime: 5,
  easyApplyOnly: true,
  skipApplied: true,
  saveJobs: false
};

// Load settings from storage
async function loadSettings() {
  try {
    const result = await chrome.storage.local.get(['settings', 'stats']);
    const settings = result.settings || defaultSettings;
    const stats = result.stats || { applied: 0, failed: 0, total: 0 };
    
    // Populate form fields
    document.getElementById('jobCategories').value = settings.jobCategories;
    document.getElementById('location').value = settings.location;
    
    document.getElementById('expEntry').checked = settings.experienceLevel.entry;
    document.getElementById('expAssociate').checked = settings.experienceLevel.associate;
    document.getElementById('expMid').checked = settings.experienceLevel.mid;
    document.getElementById('expSenior').checked = settings.experienceLevel.senior;
    
    document.getElementById('typeFullTime').checked = settings.jobType.fullTime;
    document.getElementById('typePartTime').checked = settings.jobType.partTime;
    document.getElementById('typeContract').checked = settings.jobType.contract;
    document.getElementById('typeInternship').checked = settings.jobType.internship;
    
    document.getElementById('workRemote').checked = settings.workLocation.remote;
    document.getElementById('workHybrid').checked = settings.workLocation.hybrid;
    document.getElementById('workOnsite').checked = settings.workLocation.onsite;
    
    dailyLimitSlider.value = settings.dailyLimit;
    dailyLimitValue.textContent = settings.dailyLimit;
    delayTimeSlider.value = settings.delayTime;
    delayTimeValue.textContent = settings.delayTime;
    
    document.getElementById('easyApplyOnly').checked = settings.easyApplyOnly;
    document.getElementById('skipApplied').checked = settings.skipApplied;
    document.getElementById('saveJobs').checked = settings.saveJobs;
    
    // Update stats
    updateStats(stats);
  } catch (error) {
    console.error('Error loading settings:', error);
  }
}

// Save settings to storage
async function saveSettings() {
  const settings = {
    jobCategories: document.getElementById('jobCategories').value,
    location: document.getElementById('location').value,
    experienceLevel: {
      entry: document.getElementById('expEntry').checked,
      associate: document.getElementById('expAssociate').checked,
      mid: document.getElementById('expMid').checked,
      senior: document.getElementById('expSenior').checked
    },
    jobType: {
      fullTime: document.getElementById('typeFullTime').checked,
      partTime: document.getElementById('typePartTime').checked,
      contract: document.getElementById('typeContract').checked,
      internship: document.getElementById('typeInternship').checked
    },
    workLocation: {
      remote: document.getElementById('workRemote').checked,
      hybrid: document.getElementById('workHybrid').checked,
      onsite: document.getElementById('workOnsite').checked
    },
    dailyLimit: parseInt(dailyLimitSlider.value),
    delayTime: parseInt(delayTimeSlider.value),
    easyApplyOnly: document.getElementById('easyApplyOnly').checked,
    skipApplied: document.getElementById('skipApplied').checked,
    saveJobs: document.getElementById('saveJobs').checked
  };
  
  try {
    await chrome.storage.local.set({ settings });
    console.log('Settings saved successfully');
  } catch (error) {
    console.error('Error saving settings:', error);
  }
}

// Update stats display
function updateStats(stats) {
  appliedCount.textContent = stats.applied || 0;
  const remaining = (stats.dailyLimit || 50) - (stats.applied || 0);
  remainingCount.textContent = Math.max(0, remaining);
  
  const total = stats.applied + stats.failed;
  const rate = total > 0 ? Math.round((stats.applied / total) * 100) : 0;
  successRate.textContent = rate + '%';
}

// Update status badge
function updateStatus(status) {
  const statusText = statusBadge.querySelector('.status-text');
  statusBadge.className = 'status-badge';
  
  switch(status) {
    case 'running':
      statusBadge.classList.add('active');
      statusText.textContent = 'Running';
      startBtn.disabled = true;
      stopBtn.disabled = false;
      break;
    case 'stopped':
      statusBadge.classList.add('stopped');
      statusText.textContent = 'Stopped';
      startBtn.disabled = false;
      stopBtn.disabled = true;
      break;
    default:
      statusText.textContent = 'Ready';
      startBtn.disabled = false;
      stopBtn.disabled = true;
  }
}

// Event Listeners
startBtn.addEventListener('click', async () => {
  await saveSettings();
  
  // Send message to content script to start
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  
  if (!tab.url.includes('linkedin.com')) {
    alert('Please navigate to LinkedIn job search page first!');
    return;
  }
  
  try {
    await chrome.tabs.sendMessage(tab.id, { action: 'start' });
    updateStatus('running');
  } catch (error) {
    console.error('Error starting automation:', error);
    alert('Please refresh the LinkedIn page and try again.');
  }
});

stopBtn.addEventListener('click', async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  
  try {
    await chrome.tabs.sendMessage(tab.id, { action: 'stop' });
    updateStatus('stopped');
  } catch (error) {
    console.error('Error stopping automation:', error);
  }
});

resetBtn.addEventListener('click', async () => {
  if (confirm('Reset all settings to defaults?')) {
    await chrome.storage.local.set({ settings: defaultSettings });
    await loadSettings();
  }
});

historyBtn.addEventListener('click', () => {
  chrome.tabs.create({ url: 'history.html' });
});

// Slider updates
dailyLimitSlider.addEventListener('input', (e) => {
  dailyLimitValue.textContent = e.target.value;
});

delayTimeSlider.addEventListener('input', (e) => {
  delayTimeValue.textContent = e.target.value;
});

// Auto-save on input changes
document.querySelectorAll('input, select, textarea').forEach(element => {
  element.addEventListener('change', saveSettings);
});

// Listen for status updates from content script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'updateStats') {
    updateStats(message.stats);
  } else if (message.action === 'updateStatus') {
    updateStatus(message.status);
  }
});

// Initialize
loadSettings();
