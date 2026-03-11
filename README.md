# LinkedIn Job Auto-Apply Extension

A clean, easy-to-use Chrome extension that automates LinkedIn job applications with smart filters and customizable settings.

## ⚠️ Important Warning

**This tool automates interactions with LinkedIn, which may violate LinkedIn's Terms of Service. Use at your own risk. Your LinkedIn account could be restricted or banned.**

## ✨ Features

- 🎯 **Smart Job Filtering**: Filter by categories, location, experience level, and job type
- 🚀 **Automated Applications**: Automatically apply to jobs using LinkedIn's Easy Apply feature
- 📊 **Real-time Stats**: Track applications, success rate, and remaining daily limit
- ⚙️ **Customizable Settings**: Configure delays, limits, and preferences
- 🎨 **Clean Modern UI**: Beautiful, intuitive interface with dark LinkedIn theme
- 💾 **Auto-save Progress**: Never lose track of jobs you've applied to
- 🔒 **Safe Automation**: Built-in delays and human-like behavior to avoid detection

## 📦 Installation

### From Source

1. **Download or clone this repository**
   ```bash
   git clone <repository-url>
   cd job-apply
   ```

2. **Open Chrome Extensions**
   - Navigate to `chrome://extensions/`
   - Enable "Developer mode" (top right toggle)

3. **Load the extension**
   - Click "Load unpacked"
   - Select the `job-apply` folder
   - The extension icon should appear in your toolbar

### Create Icons (Required)

Before loading the extension, you need to create icon images:

1. Create an `icons` folder in the project directory
2. Add three PNG files:
   - `icon16.png` (16x16 pixels)
   - `icon48.png` (48x48 pixels)
   - `icon128.png` (128x128 pixels)

You can use any image editor or online tool to create a LinkedIn-themed icon (blue briefcase recommended).

## 🚀 Usage

### Getting Started

1. **Navigate to LinkedIn Jobs**
   - Go to [linkedin.com/jobs](https://www.linkedin.com/jobs)
   - Search for your desired job title/keywords

2. **Open the Extension**
   - Click the extension icon in your toolbar
   - The settings panel will open

3. **Configure Your Settings**

   **Job Categories**
   - Enter job titles separated by commas
   - Example: `Software Engineer, Developer, Data Analyst`

   **Location**
   - Enter your preferred location or "Remote"

   **Experience Level**
   - ✅ Entry Level
   - ✅ Associate
   - ✅ Mid-Senior Level
   - ⬜ Senior/Director

   **Job Type**
   - ✅ Full-time
   - ⬜ Part-time
   - ⬜ Contract
   - ⬜ Internship

   **Work Location**
   - ✅ Remote
   - ✅ Hybrid
   - ⬜ On-site

   **Application Limits**
   - **Daily Limit**: 10-150 applications (default: 50)
   - **Delay**: 3-15 seconds between applications (default: 5s)

   **Options**
   - ✅ Easy Apply Only (recommended)
   - ✅ Skip Already Applied
   - ⬜ Save Jobs Before Applying

4. **Start Automation**
   - Click the blue "Start Applying" button
   - The extension will begin processing jobs
   - Monitor progress in the stats dashboard

5. **Stop Anytime**
   - Click the "Stop" button to pause automation
   - Your progress is saved automatically

### Tips for Best Results

- ✅ Start with a specific job search on LinkedIn
- ✅ Use relevant job categories and keywords
- ✅ Keep delays at 5+ seconds to avoid detection
- ✅ Limit daily applications to 50-100 max
- ❌ Don't run continuously for hours
- ❌ Don't set delay too low (< 3 seconds)
- ❌ Don't exceed LinkedIn's daily limit (~150 Easy Apply jobs)

## 📊 Dashboard Features

### Stats Overview
- **Applied Today**: Number of successful applications
- **Remaining**: Applications left before hitting daily limit
- **Success Rate**: Percentage of successful vs failed applications

### Status Indicator
- 🟢 **Ready**: Extension loaded and ready to start
- 🔵 **Running**: Actively applying to jobs
- 🔴 **Stopped**: Automation paused or stopped

## 🔧 Technical Details

### Architecture

```
job-apply/
├── manifest.json          # Extension configuration
├── popup.html            # Main UI interface
├── popup.css             # Styling
├── popup.js              # UI logic and settings
├── content.js            # LinkedIn page automation
├── content.css           # Visual indicators on LinkedIn
├── background.js         # Service worker for background tasks
└── icons/                # Extension icons (you need to create these)
    ├── icon16.png
    ├── icon48.png
    └── icon128.png
```

### How It Works

1. **Content Script** (`content.js`) runs on LinkedIn pages
2. **Detects job listings** and Easy Apply buttons
3. **Clicks through application modals**, filling required fields
4. **Tracks progress** in Chrome storage
5. **Updates UI** with real-time stats
6. **Respects delays** and limits to appear human-like

### Auto-fill Capabilities

The extension can automatically handle:
- ✅ Phone number fields (configure in code)
- ✅ Work authorization questions (defaults to "Yes")
- ✅ Multi-step Easy Apply forms
- ✅ Resume uploads (uses your default LinkedIn resume)
- ⚠️ Custom questions may require manual input

## ⚙️ Customization

### Modify Default Settings

Edit `popup.js` to change defaults:

```javascript
const defaultSettings = {
  jobCategories: 'Your Job Title',
  location: 'Your City',
  dailyLimit: 50,
  delayTime: 5,
  // ... more settings
};
```

### Add Phone Number Auto-fill

Edit `content.js`, find the `fillFormFields()` function:

```javascript
if (labelLower.includes('phone')) {
  input.value = '555-123-4567'; // Your phone number
}
```

## 🐛 Troubleshooting

### Extension not working
- ✅ Refresh the LinkedIn page
- ✅ Reload the extension from `chrome://extensions`
- ✅ Check browser console for errors (F12)

### No jobs being applied to
- ✅ Make sure you're on a LinkedIn job search results page
- ✅ Check that "Easy Apply" filter is enabled on LinkedIn
- ✅ Verify your settings match available jobs

### Applications failing
- ✅ Some jobs require additional information
- ✅ Try increasing the delay time
- ✅ Check if LinkedIn is requesting CAPTCHA

### Stats not updating
- ✅ Close and reopen the extension popup
- ✅ The stats reset daily at midnight

## 📝 Changelog

### Version 1.0.0
- Initial release
- Easy Apply automation
- Customizable filters
- Real-time stats dashboard
- Auto-save progress
- Daily limit enforcement

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Submit a pull request

## 📄 License

This project is for educational purposes only. Use responsibly and at your own risk.

## 🙏 Disclaimer

This extension is not affiliated with, endorsed by, or sponsored by LinkedIn Corporation. LinkedIn is a registered trademark of LinkedIn Corporation.

**Use of this tool may violate LinkedIn's Terms of Service. The developers are not responsible for any consequences resulting from its use, including but not limited to account suspension or termination.**

## 📧 Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

**Remember**: Quality over quantity. Mass applying may hurt your chances. Use this tool wisely! 🎯
