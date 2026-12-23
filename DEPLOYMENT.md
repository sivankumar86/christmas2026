# Christmas 2026 GitHub Deployment Instructions

Follow these steps to deploy your Christmas 2026 React + Vite project to GitHub Pages:

## ✅ **Already Done (Local)**
- ✅ Git repository initialized
- ✅ Initial commit created: "Christmas 2026 React + Vite project"
- ✅ All files are staged and ready to push

## 📋 **Step 1: Create GitHub Repository**

1. Go to **[GitHub](https://github.com)** and sign in
2. Click the **"+" icon** in the top right → **"New repository"**
3. **Repository name:** `christmas2026`
4. **Description:** "Christmas 2026 celebration website built with React + Vite" (optional)
5. **DO NOT** initialize with README, .gitignore, or license (we already have them)
6. **Click "Create repository"**

## 🔗 **Step 2: Connect and Push to GitHub**

**Copy and paste these commands in order:**

```bash
# 1. Navigate to project
cd /Users/lakhshi/projects/christmas2026

# 2. Add your GitHub repository (AFTER creating it on GitHub)
#    Replace YOUR_USERNAME with your actual GitHub username
git remote add origin https://github.com/YOUR_USERNAME/christmas2026.git

# 3. Ensure we're on main branch
git branch -M main

# 4. Push everything to GitHub
git push -u origin main
```

## 🌐 **Step 3: Enable GitHub Pages**

1. Go to your repository: `https://github.com/YOUR_USERNAME/christmas2026`
2. Click **"Settings"**
3. Scroll down to **"Pages"** in the left sidebar
4. Under **"Source"**, select **"GitHub Actions"**
5. The deployment workflow will run automatically

## 🚀 **Step 4: Access Your Christmas 2026 Site**

Your site will be available at:
```
https://YOUR_USERNAME.github.io/christmas2026/
```

**Note:** It may take 1-2 minutes for the first deployment to complete.

## 🎄 **Step 5: Update Your Info**

1. **Update `package.json`** (replace `your-username`):
```json
"homepage": "https://YOUR_USERNAME.github.io/christmas2026"
```

2. **Update links** in `src/App.jsx` with your actual GitHub username

## 📁 **Project Structure Ready for GitHub**

```
christmas2026/                  # Your repository
├── src/                       # Source code
│   ├── App.jsx               # Christmas 2026 React component
│   ├── App.css               # Festive Christmas styles
│   ├── main.jsx              # Entry point
│   └── index.css             # Global styles
├── public/                    # Static assets
├── .github/workflows/        # GitHub Actions
│   └── deploy.yml            # Auto-deployment to GitHub Pages
├── package.json              # Dependencies & scripts
├── vite.config.js            # Vite configured for GitHub Pages
├── README.md                 # Project documentation
├── DEPLOYMENT.md             # This deployment guide
├── LICENSE                   # MIT License
└── .gitignore               # Git ignore rules
```

## 🔧 **Local Development Commands**

```bash
# Development server (already running)
npm run dev

# Build for production
npm run build

# Preview built site
npm run preview

# Manual deployment (after git push)
npm run deploy
```

## 💡 **GitHub Pages Notes**

- **Multiple sites?** YES! Each repository gets its own site:
  - `username.github.io/christmas2026`
  - `username.github.io/other-project`
  - `username.github.io/another-project`

- **One special site:** `username.github.io` (requires repository named `username.github.io`)

- **Custom domains** can be configured in Settings → Pages

## 🎅 **Your Christmas 2026 Site Features**
- ✅ Festive Christmas design with animations
- ✅ Responsive layout (mobile & desktop)
- ✅ GitHub Pages deployment ready
- ✅ Auto-deployment with GitHub Actions
- ✅ Modern React + Vite stack
- ✅ Countdown timer & holiday features

## 🚨 **Troubleshooting**

### Repository already exists?
```bash
# Remove old remote
git remote remove origin

# Add new remote
git remote add origin https://github.com/YOUR_USERNAME/christmas2026.git
```

### Push rejected?
```bash
# Force push (use with caution)
git push -u origin main --force
```

### Build errors?
- Check GitHub Actions logs
- Run `npm install` locally first
- Ensure Node.js 18+ is installed

---

**🎄 Your Christmas 2026 project is ready to go live on GitHub!** 🎄

After pushing to GitHub, your site will automatically deploy and be available at:
`https://YOUR_USERNAME.github.io/christmas2026/`