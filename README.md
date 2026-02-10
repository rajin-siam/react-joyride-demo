# React Joyride Tutorial Demo 🎉

An interactive tutorial application that teaches you how to use React Joyride to create guided product tours in your React applications.

## What is React Joyride?

React Joyride is a powerful library for creating step-by-step walkthroughs and product tours in React applications. It's perfect for:
- User onboarding experiences
- Feature announcements
- Interactive tutorials
- Guiding users through complex interfaces

## 🎯 What You'll Learn

This demo teaches you:

1. **Step Configuration** - How to define tour steps with targets, content, and placement
2. **Callbacks & Events** - Handling user interactions and tour state changes
3. **Styling** - Customizing tooltip appearance (globally and per-step)
4. **State Management** - Controlling tours programmatically with React state
5. **Dynamic Tours** - Creating tours that respond to user actions and conditional content

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The app will automatically open in your browser at `http://localhost:3000`

## 📚 Understanding the Code

### Core Concepts

#### 1. Defining Steps

Each step in the tour is an object with these properties:

```typescript
const steps: Step[] = [
  {
    target: '.my-element',      // CSS selector for the element to highlight
    content: 'Hello!',           // Content to show (can be JSX)
    placement: 'bottom',         // Where to position tooltip
    disableBeacon: true,        // Skip pulsing beacon animation
    spotlightClicks: true,      // Allow clicking on highlighted element
  }
];
```

**Key Properties:**
- `target`: Any valid CSS selector (class, ID, data attribute)
- `content`: String or JSX element (can include rich formatting)
- `placement`: `top`, `bottom`, `left`, `right`, `center`, `auto`
- `disableBeacon`: Skip the pulsing dot before showing tooltip
- `spotlightClicks`: Allow interaction with the highlighted element
- `styles`: Custom styles for this specific step

#### 2. The Joyride Component

```typescript
<Joyride
  steps={steps}                    // Your array of steps
  run={run}                        // Boolean to start/stop tour
  stepIndex={stepIndex}            // Current step (for controlled mode)
  continuous={true}                // Show next/back buttons
  scrollToFirstStep={true}         // Auto-scroll to first step
  showSkipButton={true}            // Show skip button
  showProgress={true}              // Show "2/7" progress indicator
  callback={handleJoyrideCallback} // Event handler function
  styles={customStyles}            // Global styling object
/>
```

#### 3. Callback Handler

The callback function receives events throughout the tour:

```typescript
const handleJoyrideCallback = (data: CallBackProps) => {
  const { action, index, status, type } = data;
  
  // action: 'next', 'prev', 'skip', 'close', etc.
  // index: Current step number
  // status: 'running', 'finished', 'skipped', etc.
  // type: Event type like 'step:after', 'tour:end'
  
  if (status === 'finished' || status === 'skipped') {
    // Tour ended - reset state
    setRun(false);
  }
};
```

**Common Status Values:**
- `STATUS.RUNNING` - Tour is active
- `STATUS.FINISHED` - Tour completed normally
- `STATUS.SKIPPED` - User clicked skip
- `STATUS.PAUSED` - Tour temporarily paused

**Common Action Values:**
- `ACTIONS.NEXT` - User clicked next
- `ACTIONS.PREV` - User clicked back
- `ACTIONS.SKIP` - User clicked skip
- `ACTIONS.CLOSE` - User closed tooltip

#### 4. Styling

You can style tooltips globally or per-step:

```typescript
// Global styles (applied to all steps)
<Joyride
  styles={{
    options: {
      primaryColor: '#667eea',        // Main color (buttons, arrows)
      textColor: '#2c3e50',           // Text color
      backgroundColor: '#ffffff',      // Tooltip background
      borderRadius: 12,                // Border radius in pixels
      overlayColor: 'rgba(0,0,0,0.7)', // Backdrop overlay
      zIndex: 10000,                   // Z-index for tooltip
    },
    tooltip: {
      fontSize: 16,
      padding: 24,
    },
    buttonNext: {
      backgroundColor: '#667eea',
      padding: '10px 20px',
    }
  }}
/>

// Per-step styles (override global for specific step)
{
  target: '.special',
  content: 'Special step!',
  styles: {
    options: {
      primaryColor: '#e74c3c',  // Red for this step only
    }
  }
}
```

## 🎨 Advanced Features

### Dynamic Content

Tours can highlight elements that appear conditionally:

```typescript
const [showPanel, setShowPanel] = useState(false);

// This step only makes sense if the panel is visible
{
  target: '.settings-panel',
  content: 'Here are your settings!',
}

// In your callback, ensure the panel is open when needed
if (index === 3 && !showPanel) {
  setShowPanel(true);
}
```

### Controlled vs Uncontrolled Mode

**Uncontrolled** (Joyride manages state):
```typescript
<Joyride steps={steps} run={true} />
```

**Controlled** (You manage state):
```typescript
const [stepIndex, setStepIndex] = useState(0);

<Joyride 
  steps={steps} 
  run={true}
  stepIndex={stepIndex}
  callback={(data) => {
    setStepIndex(data.index);
  }}
/>
```

### Restarting Tours

To restart a tour, you can use a key prop:

```typescript
const [tourKey, setTourKey] = useState(0);

const restartTour = () => {
  setTourKey(prev => prev + 1);  // Force remount
  setRun(true);
};

<Joyride key={tourKey} ... />
```

## 📖 Project Structure

```
react-joyride-demo/
├── src/
│   ├── main.tsx              # App entry point
│   ├── App.tsx               # Root component
│   └── react-joyride-demo.tsx # Main demo component with tour
├── index.html                # HTML template
├── package.json              # Dependencies
├── tsconfig.json             # TypeScript config
├── vite.config.ts            # Vite build config
└── README.md                 # This file
```

## 🔧 Available Scripts

```bash
# Start development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run TypeScript type checking
npm run lint
```

## 💡 Tips & Best Practices

1. **Keep steps focused** - Each step should explain one thing clearly
2. **Use clear selectors** - Prefer class names over complex selectors
3. **Test on different screens** - Tours should work on mobile and desktop
4. **Don't overload users** - 5-7 steps is usually optimal
5. **Make it skippable** - Always allow users to exit the tour
6. **Handle edge cases** - Check if elements exist before highlighting them
7. **Use callbacks wisely** - Don't make the tour too complex with too much logic

## 🐛 Common Issues

**Element not highlighting?**
- Check if the CSS selector is correct
- Ensure the element exists in the DOM before the tour starts
- Try adding a small delay: `setTimeout(() => setRun(true), 100)`

**Tour won't restart?**
- Use the `key` prop trick to force remount
- Reset all state variables (run, stepIndex, etc.)

**Tooltip positioning wrong?**
- Try different `placement` values
- Check for CSS issues (overflow: hidden, z-index conflicts)
- Use `placement: 'auto'` to let Joyride decide

## 📚 Resources

- [React Joyride Documentation](https://docs.react-joyride.com/)
- [React Joyride GitHub](https://github.com/gilbarbara/react-joyride)
- [TypeScript Documentation](https://www.typescriptlang.org/)

## 🎓 Next Steps

After completing this tutorial, try:
1. Creating a tour for your own application
2. Implementing multi-step onboarding flows
3. Adding analytics tracking to tour events
4. Creating context-aware tours based on user behavior
5. Building a tour system with localStorage to track completion

---

Happy learning! 🚀

If you have questions or find issues, feel free to modify and experiment with the code.
