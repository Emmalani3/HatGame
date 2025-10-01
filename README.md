# Find Your Hat (Terminal Game)

A tiny terminal game written in JavaScript/Node. Navigate with **WASD** to find your **^ hat** without falling into **O holes** or walking off the map. Your path is marked with ***.

---

## Quick Start

### 1) Install Node.js
- Download from **https://nodejs.org/** (LTS version recommended).
- Verify:
  ```bash
  node -v
  npm -v
  ```

### 2) Get the code
Using **git** (recommended):
```bash
# Replace with your repo URL
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>
```

Or download the ZIP from GitHub → **Code ▸ Download ZIP**, then unzip and `cd` into the folder.

### 3) Install dependencies
This project uses **prompt-sync** for terminal input.

```bash
npm install
# if your package.json isn’t set up yet, you can do:
# npm init -y
# npm i prompt-sync
```

### 4) Run the game
```bash
node main.js
```

---

## How to Play

- Controls: **W** = up, **A** = left, **S** = down, **D** = right  
- Quit anytime: type **q** (or **quit/exit**) and press Enter  
- Goal: reach the **^ hat**  
- Avoid: **O holes** and walking outside the field  
- Your current path is shown with ***

You’ll see the board re-render each turn and be prompted for your next move.

---

## What’s in the Code

- `Field` class handles:
  - Printing the board
  - Movement, bounds checks, win/lose logic
  - Static `Field.generateField(height, width, holePercent)` to create random maps  
    - Example: `Field.generateField(5, 5, 0.25)` → 5×5 board, ~25% holes

- The game loop:
  - Prints the field
  - Reads your input (W/A/S/D or `q`)
  - Moves the player and reports win/lose status

---

## Customize

Open `main.js` and tweak:

```js
// Field size and difficulty
const randomField = Field.generateField(5, 5, 0.25);
//            height ^  width ^  holes ^ (0.0 to 1.0)
```

- Increase `height`/`width` for a bigger map
- Increase `holePercent` (e.g., `0.35`) for a harder game
- Decrease `holePercent` (e.g., `0.15`) for an easier game

---

## Troubleshooting

- **“Cannot find module 'prompt-sync'”**
  ```bash
  npm i prompt-sync
  ```
- **Terminal prompt duplicates or wraps weirdly (in-browser terminals)**
  - Keep prompt text short (e.g., `"> "`), reduce board width, or run locally in your OS terminal.
  - If you used ANSI clears, consider replacing with simple `console.log('\n'.repeat(40))` between turns.

- **Windows PowerShell execution policy errors**
  - Usually unrelated; running `node main.js` should work. If scripts are blocked for other tasks, run PowerShell as Admin and:
    ```powershell
    Set-ExecutionPolicy RemoteSigned
    ```
    (Only if you understand the security implications.)

---

## Scripts (optional)

If you want a convenience script, add this to `package.json`:

```json
{
  "name": "find-your-hat",
  "version": "1.0.0",
  "type": "commonjs",
  "scripts": {
    "start": "node main.js"
  },
  "dependencies": {
    "prompt-sync": "^4.2.0"
  }
}
```

Run with:
```bash
npm start
```

---

## License

MIT (or your preferred license). If you’d like a template, I can drop in a `LICENSE` file for you.
