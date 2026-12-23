# GitHub Deployment Instructions

Follow these steps to deploy your React + Vite welcome project to GitHub Pages:

## Step 1: Create a GitHub Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click the "+" icon in the top right and select "New repository"
3. Name your repository "welcome-project"
4. Make it public or private (GitHub Pages works with both)
5. **DO NOT** initialize with README, .gitignore, or license

## Step 2: Initialize Git Locally

```bash
# Navigate to your project
cd /Users/lakhshi/projects/welcome-project

# Initialize git repository
git init

# Add all files
git add .

# Commit your changes
git commit -m "Initial commit: React + Vite welcome project"
```

## Step 3: Connect to GitHub Repository

Copy the commands from your newly created GitHub repository (should look like):

```bash
# Add the remote repository
git remote add origin https://github.com/YOUR_USERNAME/welcome-project.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## Step 4: Configure GitHub Pages

1. Go to your repository on GitHub
2. Click on "Settings"
3. Scroll down to "Pages" in the left sidebar
4. Under "Source", select "GitHub Actions"
5. The deployment workflow will automatically run

## Step 5: Access Your Deployed Site

Your site will be available at:
```
https://YOUR_USERNAME.github.io/welcome-project/
```

## Step 6: Customize (Optional)

1. Update the `homepage` field in `package.json`:
```json
"homepage": "https://YOUR_USERNAME.github.io/welcome-project"
```

2. Update any links in the app to use your actual GitHub username

## Alternative: Manual Deployment

If you prefer manual deployment, you can use:

```bash
# Install gh-pages if not already installed
npm install gh-pages --save-dev

# Deploy
npm run deploy
```

## Troubleshooting

### Build Errors
- Make sure you're using Node.js 18 or higher
- Run `npm install` to ensure all dependencies are installed
- Check the GitHub Actions logs for detailed error messages

### 404 Errors on GitHub Pages
- Make sure the base path in `vite.config.js` is set to `/welcome-project/`
- Wait a few minutes after deployment (GitHub Pages can take time to propagate)

### Local Development
- Run `npm run dev` for development server
- Run `npm run build` to test the production build locally
- Run `npm run preview` to preview the built site locally

## Project Structure Created

```
welcome-project/
├── src/                    # Source code
│   ├── App.jsx            # Main React component
│   ├── App.css            # Main styles
│   ├── main.jsx           # Entry point
│   └── index.css          # Global styles
├── public/                # Static assets
├── .github/workflows/     # GitHub Actions workflow
│   └── deploy.yml         # Auto-deployment configuration
├── dist/                  # Built files (generated)
├── package.json           # Dependencies & scripts
├── vite.config.js         # Vite configuration
├── README.md              # Project documentation
├── LICENSE                # MIT License
└── .gitignore            # Git ignore rules
```

Your project is now ready for development and deployment! 🎉