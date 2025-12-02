# VS Code Test 1

A minimal Node.js web app that turns text prompts into images using the built-in OpenAI API key. Enter a prompt in the UI, send it to the server, and fetch the generated DALL·E image.

## Repository layout
- `server.js`: lightweight HTTP server that serves static assets and proxies `/api/generate` to OpenAI.
- `public/`: static front-end assets (`index.html`, `styles.css`, `main.js`).
- `package.json` / `package-lock.json`: npm metadata so the project can be cloned and run directly from GitHub without extra setup.
- `.gitignore`: keeps `node_modules` and local artifacts out of version control.

## Running locally

1. Clone the repository (or copy it into your GitHub project) and install dependencies:
   ```bash
   npm install
   ```

2. Ensure the `OPENAI_API_KEY` environment variable is available (the environment provides one by default).

3. Start the server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) and generate an image.

## Notes for GitHub usage
- All source files needed to run the app are checked into the repository; no build step is required.
- Do not commit your `OPENAI_API_KEY` or other secrets. Configure them as repository secrets or environment variables in your hosting platform.
- The app uses only built-in Node.js modules and the provided fetch API, so it runs out-of-the-box wherever Node 18+ is available.
