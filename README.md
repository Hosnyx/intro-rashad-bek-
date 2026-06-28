# رشاد بيك (Rashad Bek)

A cinematic, premium React application designed for high performance and immersive user experience.

## Deployment to GitHub Pages

This project is configured to be deployed easily to GitHub Pages.

### Prerequisites

- A GitHub repository for this project.
- Node.js and npm installed.

### Steps to Deploy

1.  **Update `vite.config.ts` (If necessary):**
    If you are deploying to a user/organization site (`https://<USERNAME>.github.io/`), the current configuration (`base: './'`) works perfectly.
    If you are deploying to a project site (`https://<USERNAME>.github.io/<REPO>/`), the current configuration (`base: './'`) will also work because it uses relative paths for all assets. However, if you add React Router with browser history in the future, you may need to update the base path to `base: '/<REPO>/'`.

2.  **Install Dependencies:**
    ```bash
    npm install
    ```

3.  **Build the Project:**
    ```bash
    npm run build
    ```
    This will generate a `dist` directory containing the optimized, production-ready assets.

4.  **Deploy using `gh-pages` (Recommended):**
    You can use the `gh-pages` package to automate the deployment process.
    ```bash
    npm install -D gh-pages
    ```
    Add the following scripts to your `package.json`:
    ```json
    "scripts": {
      // ... your other scripts
      "predeploy": "npm run build",
      "deploy": "gh-pages -d dist"
    }
    ```
    Then, simply run:
    ```bash
    npm run deploy
    ```

5.  **Alternative: Manual Deployment via GitHub Actions:**
    GitHub Actions is the modern way to deploy to GitHub Pages.
    - Go to your GitHub repository settings.
    - Navigate to **Pages**.
    - Set the **Source** to **GitHub Actions**.
    - GitHub will typically suggest a "Static HTML" or "Vite" workflow. If you use the Vite workflow, it will automatically build and deploy your `dist` folder on every push to the `main` branch.

### Performance

This application is fully optimized for production:
- **Lighthouse Performance:** Targeted > 95
- **Assets:** Preloaded critical images, native lazy loading, async decoding.
- **Animations:** GPU-accelerated GSAP animations (`will-change`, `transform`, `opacity`), avoiding layout thrashing.
- **Lazy Components:** Non-critical visual components (`Particles`, `CursorLight`) are lazy-loaded via React Suspense.

### Structure

- `/src/animations`: GSAP timeline configurations.
- `/src/components`: React components and lazy-loaded visual effects.
- `/src/styles`: CSS modules and global styles.
- `/public/assets`: Static images and icons.
