# Quick Start Installation Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Create Icons (REQUIRED)

The extension needs 3 icon files. Here's the fastest way:

1. Open PowerShell in the job-apply folder
2. Run these commands:

```powershell
# Already done - icons folder exists
# Just need to add the actual PNG files
```

**Quick Icon Creation Options:**

**A) Use an AI Image Generator:**
- Go to Canva.com or any image editor
- Create a 128x128 blue square with a white briefcase icon
- Download as PNG
- Resize to create 48x48 and 16x16 versions
- Save all three as icon128.png, icon48.png, icon16.png in the icons/ folder

**B) Use a Free Icon Website:**
- Visit https://icons8.com or https://www.flaticon.com
- Search for "briefcase" or "job"
- Download in LinkedIn blue color (#0A66C2)
- Get in all three sizes

**C) Quick Placeholder (Testing Only):**
- Use any blue square image
- Rename to icon16.png, icon48.png, icon128.png
- Place in icons/ folder

### Step 2: Load Extension in Chrome

1. Open Chrome and go to: `chrome://extensions/`

2. Enable **Developer mode** (toggle in top-right corner)

3. Click **"Load unpacked"** button

4. Navigate to and select: `C:\tydawkinsbuynsale-cell\job-apply`

5. Click **"Select Folder"**

✅ The extension should now appear in your extensions list!

### Step 3: Pin the Extension

1. Click the puzzle piece icon in Chrome toolbar
2. Find "LinkedIn Job Auto-Apply"
3. Click the pin icon to keep it visible

### Step 4: Test It Out

1. Go to [linkedin.com/jobs](https://www.linkedin.com/jobs)
2. Search for any job (e.g., "Software Engineer")
3. Click the extension icon
4. Review the settings
5. Click **"Start Applying"**

### Step 5: Configure Your Settings

**Recommended First-Time Settings:**
- Daily Limit: 20-30 (start small)
- Delay: 6-8 seconds (safer)
- Easy Apply Only: ✅ Checked
- Skip Already Applied: ✅ Checked

## ⚠️ Important First Use Tips

1. **Test with a low limit first** (10-20 jobs)
2. **Watch it run the first time** to ensure it works correctly
3. **Don't leave it unattended** during initial testing
4. **Check that your LinkedIn resume is up to date**
5. **Be ready to stop it** if something goes wrong

## 🐛 If Something Goes Wrong

**Extension won't load:**
- Make sure you created the three icon files
- Check that manifest.json exists in the folder

**Can't start automation:**
- Refresh the LinkedIn page (F5)
- Make sure you're on a job search results page
- Try reloading the extension

**Applications failing:**
- Increase delay time to 8-10 seconds
- Check if LinkedIn is showing CAPTCHA
- Verify your LinkedIn profile is complete

## 📊 What to Expect

When running properly, you'll see:
- ✅ Real-time stats updating in the extension popup
- ✅ Job cards being clicked on LinkedIn
- ✅ Easy Apply modals opening and closing
- ✅ Progress counter incrementing

**Normal Speed:** 
- ~5-10 applications per minute (with 5-6 second delay)
- ~50 applications in ~10-15 minutes

## 🎯 Next Steps

Once it's working:
1. Customize your job categories
2. Fine-tune your filters
3. Set appropriate daily limits
4. Consider adding your phone number to auto-fill (edit content.js)

---

**Need Help?** Check the full README.md for detailed documentation!
