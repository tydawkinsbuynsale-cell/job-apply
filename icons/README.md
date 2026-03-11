# Icon Placeholder
# You need to create actual icon images for the extension to work properly

## Required Icons:

1. icon16.png (16x16 pixels)
2. icon48.png (48x48 pixels)  
3. icon128.png (128x128 pixels)

## How to Create Icons:

### Option 1: Use an Online Tool
- Go to https://www.flaticon.com or https://www.canva.com
- Search for "briefcase" or "LinkedIn" style icons
- Customize with LinkedIn blue color (#0A66C2)
- Download in the required sizes

### Option 2: Use an Image Editor
- Create a simple design with a blue briefcase or "LI" letters
- Use LinkedIn's brand color: #0A66C2
- Export in PNG format at each required size

### Option 3: Quick Placeholder
For testing purposes, you can use this PowerShell command to create placeholder icons:

```powershell
# Run this in PowerShell from the job-apply directory

# Create icons directory if it doesn't exist
New-Item -ItemType Directory -Force -Path "icons"

# Note: You'll still need to manually create the actual PNG files
# This just creates the folder structure
```

### Recommended Design:
- Background: LinkedIn blue (#0A66C2)
- Icon: White briefcase or LinkedIn "in" logo
- Style: Flat, modern, minimal

Once you have your icons, place them in the icons/ folder and the extension will be ready to use!
