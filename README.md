# A Little Letter — standalone React project

This is an isolated version of the envelope + opening-letter experience. It has no router, weather widgets, Kitty controls, side buttons, or other pages.

## Run it
1. Install Node.js (LTS).
2. Extract this ZIP and open the extracted folder in VS Code.
3. Open Terminal in that folder and run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the local address Vite prints (usually http://localhost:5173).

To make a production build, run `npm run build`.

## Change the words
Open `src/letterContent.js`. Edit the strings and the `paragraphs` array. Each array item becomes one paragraph on the letter. Change the signature in `signatureLine` and `signatureName`.

## About the floral paper
The original floral paper artwork is loaded from the public Vanilla Tequila GitHub repository so the original look is retained without bundling unrelated site assets. Internet access is required for that background image. The envelope, flap, wax seal, break effect, paper movement, letter unfold, float and text-reveal animations are local CSS.

The final button is intentionally just a visual ending button for this standalone version; it does not navigate to the rest of the original website.


## Added interaction
- A lightweight purple-heart cursor trail appears as you move the mouse. It is decorative and does not interfere with clicks.
- Weather controls are intentionally omitted from this standalone letter version.
