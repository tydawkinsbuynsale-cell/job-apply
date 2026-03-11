// Background service worker
console.log('LinkedIn Auto-Apply background service worker loaded');

// Handle installation
chrome.runtime.onInstalled.addListener((details) => {
  console.log('Extension installed:', details.reason);
  
  if (details.reason === 'install') {
    // Set default settings on first install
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
    
    chrome.storage.local.set({
      settings: defaultSettings,
      appliedJobs: [],
      stats: { applied: 0, failed: 0, total: 0 },
      lastReset: new Date().toDateString()
    });
    
    // Open welcome page
    chrome.tabs.create({ url: 'welcome.html' });
  }
});

// Listen for messages from popup and content scripts
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  console.log('Background received message:', message);
  
  if (message.action === 'updateStats') {
    // Could trigger notifications or other background tasks
    checkDailyLimit(message.stats);
  }
  
  sendResponse({ success: true });
  return true;
});

// Check if daily limit is reached and notify user
async function checkDailyLimit(stats) {
  const result = await chrome.storage.local.get(['settings']);
  const settings = result.settings || {};
  
  if (stats.applied >= settings.dailyLimit) {
    console.log('Daily limit reached!');
    
    // Could send a notification here
    try {
      chrome.notifications.create({
        type: 'basic',
        iconUrl: 'icons/icon48.png',
        title: 'LinkedIn Auto-Apply',
        message: `Daily limit reached! Applied to ${stats.applied} jobs today.`
      });
    } catch (error) {
      console.log('Notifications not supported');
    }
  }
}

// Reset stats daily
chrome.alarms.create('dailyReset', {
  when: getNextMidnight(),
  periodInMinutes: 24 * 60
});

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === 'dailyReset') {
    chrome.storage.local.set({
      stats: { applied: 0, failed: 0, total: 0 },
      lastReset: new Date().toDateString()
    });
    console.log('Daily stats reset');
  }
});

// Get next midnight timestamp
function getNextMidnight() {
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  return midnight.getTime();
}
