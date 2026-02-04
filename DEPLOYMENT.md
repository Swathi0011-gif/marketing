# Deployment Guide

This project is configured as a Next.js application. Below are the steps to manage the GitHub repository and deploy the site to Vercel.

## 1. GitHub (Source Control)

Your project is already connected to GitHub at:
**[https://github.com/Swathi0011-gif/Marketing-](https://github.com/Swathi0011-gif/Marketing-)**

### Common Commands (Terminal)
If you make changes in the future, use these commands in your VS Code terminal to update GitHub:

```bash
# 1. Stage all changes
git add .

# 2. Commit changes with a message
git commit -m "Describe your changes here"

# 3. Push to GitHub
git push
```

## 2. Vercel (Deployment)

Vercel is the recommended platform for Next.js. It connects to your GitHub repo and automatically deploys your site whenever you push changes.

### Steps to Deploy
1.  **Create a Vercel Account**: Go to [vercel.com](https://vercel.com) and sign up (recommended: "Continue with GitHub").
2.  **Add New Project**:
    *   Click the **"Add New..."** button (top right) -> **"Project"**.
    *   Select **"Continue with GitHub"**.
3.  **Import Repository**:
    *   You should see your `Marketing-` repo in the list.
    *   Click **"Import"** next to it.
4.  **Configure Project**:
    *   **Framework Preset**: It should auto-detect **Next.js**.
    *   **Root Directory**: Leave as `./`.
    *   **Build Settings**: Leave defaults.
    *   **Environment Variables**: None needed for now.
5.  **Deploy**:
    *   Click **"Deploy"**.
    *   Wait about a minute for the build to finish.

🎉 **Done!** You will get a live URL (e.g., `marketing-site-xyz.vercel.app`) that you can share.
