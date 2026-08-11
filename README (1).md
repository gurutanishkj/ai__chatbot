# Chatbox

A simple, single-page chat widget built with plain HTML, CSS, and JavaScript — no build tools, no API keys, no external services required.

## Features
- Clean chat interface with a typing indicator
- Runs entirely in the browser with simple canned/echo responses
- Easy to customize or extend with your own logic or backend

## Run it locally
Just open `index.html` in your browser — no server or build step needed.

Or serve it locally:
```bash
python3 -m http.server 8000
```
Then visit `http://localhost:8000`.

## Customizing responses
Edit the `botResponse()` function in `script.js` to change how it replies, or replace it with a `fetch()` call to your own backend if you want to connect something smarter later.

## Project structure
```
ai-chatbot-project/
├── index.html    # Markup and layout
├── style.css     # Styling
├── script.js     # Chat logic and responses
└── README.md
```

## Uploading to GitHub

1. Create a new repository on GitHub (don't initialize it with a README).
2. In this project folder, run:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: chatbox project"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo-name>.git
   git push -u origin main
   ```
3. Refresh your GitHub repo page — your project should now be there.

### Optional: deploy for free with GitHub Pages
1. Go to your repo's **Settings > Pages**.
2. Under "Build and deployment", select **Deploy from a branch**, choose `main` and `/ (root)`.
3. Save — it'll be live at `https://<your-username>.github.io/<your-repo-name>/`.

## License
Free to use and modify for your own projects.
