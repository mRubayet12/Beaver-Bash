# 🦫 Beaver Bash

A whack-a-mole game that lives inside a Chrome no-internet error page. It is built with React as a creative spin on the classic Chrome dinosaur game.

**[Play the Game!](https://beaver-bash.vercel.app/)**

---

## What It Is

You know the Chrome dinosaur game that appears when you lose your internet connection? Beaver Bash is that — reimagined as a whack-a-mole. The UI mimics Chrome's `ERR_INTERNET_DISCONNECTED` page, and instead of a dino running across the screen, a beaver randomly pops up from a hole for you to bash with a hammer. It's the same Spacebar-to-play trigger, the same high score display, just a completely different game hiding inside a fake error page.

## How It Works

- **Press Spacebar** to start the game
- A beaver will randomly pop up from a hole on screen
- **Hit it** (Spacebar while it's up) → score a point and keep going
- **Miss it** (Spacebar while it's down, or too slow) → game over; your high score is saved
- Press Spacebar again to restart

The beaver's timing is randomized on every cycle, so you can't predict when it'll appear.

## Tech Stack

- **React** (with hooks — `useState`, `useEffect`)
- **Vite** (assumed as the build tool)
- Custom CSS for layout and styling

## Getting Started

```bash
# Clone the repository
git clone https://github.com/mRubayet12/Beaver-Bash.git
cd Beaver-Bash

# Install dependencies
npm install

# Start the development server
npm run dev
```

Then open `http://localhost:5173` in your browser.


*Made with React and a healthy fear of beavers.*