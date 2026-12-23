# Christmas 2026 Project - React + Vite

A festive Christmas 2026 web application built with React and Vite, ready for deployment on GitHub Pages.

## 🚀 Features

- ⚡ **Blazing Fast** - Built with Vite for instant hot module replacement
- ⚛️ **React 18** - Latest React features with hooks and modern patterns
- 🎨 **Modern CSS** - Clean, responsive design with CSS modules
- 🌐 **GitHub Pages Ready** - Pre-configured for automatic deployment
- 📱 **Fully Responsive** - Works on desktop, tablet, and mobile
- 🔧 **Easy to Customize** - Simple project structure

## 📋 Prerequisites

- Node.js 18 or higher
- npm 9 or higher
- Git

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/christmas2026.git
   cd welcome-project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open your browser** and visit `http://localhost:5173`

## 🏗️ Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## 🚀 Deploying to GitHub Pages

### Automated Deployment (Recommended)

1. Push your code to a GitHub repository
2. Go to **Settings → Pages**
3. Select **GitHub Actions** as the source
4. Your site will be automatically deployed when you push to the `main` branch

### Manual Deployment

```bash
# Build the project
npm run build

# Deploy using gh-pages
npm run deploy
```

> **Note**: Update the `homepage` field in `package.json` with your GitHub username before deploying.

## 📁 Project Structure

```
christmas2026/
├── src/
│   ├── App.jsx           # Main Christmas application component
│   ├── App.css           # Festive Christmas styles
│   ├── main.jsx          # Application entry point
│   └── index.css         # Global styles
├── public/               # Static assets
├── .github/workflows/    # GitHub Actions workflows
├── vite.config.js        # Vite configuration
└── package.json          # Dependencies and scripts
```

## 🔧 Configuration

### Vite Configuration
The project is configured for GitHub Pages deployment. Update the `base` property in `vite.config.js` if needed.

### Customization
- Update colors in `src/App.css` CSS variables
- Modify content in `src/App.jsx`
- Add components in the `src/components/` directory (create if needed)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [React](https://react.dev/) - A JavaScript library for building user interfaces
- [Vite](https://vite.dev/) - Next Generation Frontend Tooling
- [GitHub Pages](https://pages.github.com/) - Static site hosting from GitHub

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For support, please open an issue in the GitHub repository.

---

Built with ❤️ using React + Vite