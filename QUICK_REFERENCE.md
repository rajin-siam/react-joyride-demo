# React Joyride Quick Reference Guide

## Installation

```bash
npm install react-joyride
# or
yarn add react-joyride
```

## Basic Setup

```typescript
import Joyride from 'react-joyride';

function App() {
  const steps = [
    {
      target: '.my-element',
      content: 'This is my tooltip!',
    },
  ];

  return <Joyride steps={steps} run={true} />;
}
```

## Step Properties

| Property | Type | Description |
|----------|------|-------------|
| `target` | string | CSS selector for element to highlight |
| `content` | ReactNode \| string | Tooltip content |
| `placement` | string | Tooltip position: 'top', 'bottom', 'left', 'right', 'center', 'auto' |
| `title` | ReactNode \| string | Optional title for the tooltip |
| `disableBeacon` | boolean | Skip the pulsing beacon animation |
| `disableOverlay` | boolean | Disable the overlay behind tooltip |
| `disableScrolling` | boolean | Disable scrolling to element |
| `hideBackButton` | boolean | Hide back button on this step |
| `hideCloseButton` | boolean | Hide close button on this step |
| `hideFooter` | boolean | Hide entire footer on this step |
| `isFixed` | boolean | If target uses position: fixed |
| `offset` | number | Distance from target (in pixels) |
| `placementBeacon` | string | Beacon position (same options as placement) |
| `spotlightClicks` | boolean | Allow clicks on highlighted element |
| `spotlightPadding` | number | Padding around spotlight (default: 10) |
| `styles` | object | Custom styles for this step |

## Joyride Component Props

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `steps` | Step[] | required | Array of step objects |
| `run` | boolean | false | Start/stop the tour |
| `stepIndex` | number | 0 | Current step (controlled mode) |
| `continuous` | boolean | false | Show next/back buttons |
| `scrollToFirstStep` | boolean | false | Scroll to first step on start |
| `showSkipButton` | boolean | false | Show skip button |
| `showProgress` | boolean | false | Show "2/7" progress |
| `debug` | boolean | false | Console log events |
| `disableOverlay` | boolean | false | Disable overlay globally |
| `disableScrolling` | boolean | false | Disable scrolling globally |
| `hideCloseButton` | boolean | false | Hide close button globally |
| `hideBackButton` | boolean | false | Hide back button globally |
| `spotlightClicks` | boolean | false | Allow clicks globally |
| `spotlightPadding` | number | 10 | Spotlight padding globally |
| `callback` | function | - | Event handler |
| `styles` | object | - | Global styling |
| `locale` | object | - | Custom button texts |

## Callback Data

```typescript
interface CallBackProps {
  action: string;  // 'next', 'prev', 'skip', 'close', 'reset'
  index: number;   // Current step index
  status: string;  // 'idle', 'ready', 'running', 'paused', 'finished', 'skipped', 'error'
  type: string;    // Event type: 'tour:start', 'step:before', 'step:after', 'tour:end', etc.
  step: Step;      // Current step object
  size: number;    // Total number of steps
  lifecycle: string; // 'init', 'ready', 'beacon', 'tooltip', 'complete', 'error'
}
```

## Common Callback Pattern

```typescript
const handleJoyrideCallback = (data: CallBackProps) => {
  const { action, index, status, type } = data;
  
  // Tour ended
  if ([STATUS.FINISHED, STATUS.SKIPPED].includes(status)) {
    setRun(false);
  }
  
  // Step changed
  if (type === EVENTS.STEP_AFTER) {
    setStepIndex(index + (action === ACTIONS.PREV ? -1 : 1));
  }
};
```

## Status Constants

```typescript
import { STATUS } from 'react-joyride';

STATUS.IDLE       // Tour not started
STATUS.READY      // Tour ready to start
STATUS.RUNNING    // Tour is active
STATUS.PAUSED     // Tour paused
STATUS.FINISHED   // Tour completed
STATUS.SKIPPED    // User skipped tour
STATUS.ERROR      // Error occurred
```

## Action Constants

```typescript
import { ACTIONS } from 'react-joyride';

ACTIONS.INIT    // Initialized
ACTIONS.START   // Started
ACTIONS.STOP    // Stopped
ACTIONS.RESET   // Reset
ACTIONS.PREV    // Went to previous step
ACTIONS.NEXT    // Went to next step
ACTIONS.CLOSE   // Closed tooltip
ACTIONS.SKIP    // Skipped tour
ACTIONS.UPDATE  // Updated
```

## Event Types

```typescript
import { EVENTS } from 'react-joyride';

EVENTS.TOUR_START      // Tour started
EVENTS.TOUR_END        // Tour ended
EVENTS.STEP_BEFORE     // Before showing step
EVENTS.STEP_AFTER      // After user interacts with step
EVENTS.BEACON          // Beacon clicked
EVENTS.TOOLTIP         // Tooltip appeared
EVENTS.TARGET_NOT_FOUND // Target element not found
EVENTS.ERROR           // Error occurred
```

## Styling Structure

```typescript
const styles = {
  // Main options
  options: {
    arrowColor: '#fff',
    backgroundColor: '#fff',
    beaconSize: 36,
    overlayColor: 'rgba(0, 0, 0, 0.5)',
    primaryColor: '#f04',
    spotlightShadow: '0 0 15px rgba(0, 0, 0, 0.5)',
    textColor: '#333',
    width: undefined,
    zIndex: 100,
  },
  
  // Individual elements
  beacon: {},
  beaconInner: {},
  beaconOuter: {},
  tooltip: {},
  tooltipContainer: {},
  tooltipTitle: {},
  tooltipContent: {},
  tooltipFooter: {},
  tooltipFooterSpacer: {},
  buttonNext: {},
  buttonBack: {},
  buttonClose: {},
  buttonSkip: {},
  overlay: {},
  overlayLegacy: {},
  spotlight: {},
  spotlightLegacy: {},
  floater: {},
};
```

## Custom Button Text (Locale)

```typescript
const locale = {
  back: 'Previous',
  close: 'Close',
  last: 'Finish',
  next: 'Next',
  open: 'Open the dialog',
  skip: 'Skip tour',
};

<Joyride locale={locale} ... />
```

## Common Patterns

### Auto-start for New Users

```typescript
const [run, setRun] = useState(false);

useEffect(() => {
  const hasSeenTour = localStorage.getItem('tour-completed');
  if (!hasSeenTour) {
    setRun(true);
  }
}, []);

const handleCallback = (data: CallBackProps) => {
  if (data.status === STATUS.FINISHED) {
    localStorage.setItem('tour-completed', 'true');
  }
};
```

### Restart Tour

```typescript
const [tourKey, setTourKey] = useState(0);

const restartTour = () => {
  setTourKey(prev => prev + 1);
  setRun(true);
};

<Joyride key={tourKey} ... />
```

### Dynamic Steps

```typescript
const [showAdvanced, setShowAdvanced] = useState(false);

const steps = useMemo(() => {
  const baseSteps = [...basicSteps];
  
  if (showAdvanced) {
    baseSteps.push(...advancedSteps);
  }
  
  return baseSteps;
}, [showAdvanced]);
```

### Wait for Elements

```typescript
useEffect(() => {
  // Wait for DOM elements to be ready
  const checkElement = setInterval(() => {
    const element = document.querySelector('.my-element');
    if (element) {
      setRun(true);
      clearInterval(checkElement);
    }
  }, 100);
  
  return () => clearInterval(checkElement);
}, []);
```

## Troubleshooting

### Element Not Highlighting?
- Check CSS selector is correct
- Ensure element exists in DOM
- Try adding `scrollToFirstStep={true}`
- Check z-index conflicts

### Tooltip Wrong Position?
- Try `placement: 'auto'`
- Check for `overflow: hidden` on parents
- Adjust `offset` property
- Use `isFixed: true` for fixed elements

### Tour Won't Restart?
- Use `key` prop to force remount
- Reset all state variables
- Check `run` prop is being set correctly

### Overlay Issues?
- Adjust `overlayColor` in styles
- Check `zIndex` is high enough
- Try `disableOverlay` if needed

## Best Practices

1. ✅ Keep tours short (5-7 steps max)
2. ✅ Make tours skippable
3. ✅ Use clear, concise content
4. ✅ Test on different screen sizes
5. ✅ Provide keyboard navigation
6. ✅ Track completion with analytics
7. ✅ Don't show tours repeatedly
8. ✅ Wait for elements to render
9. ✅ Use meaningful target selectors
10. ✅ Provide escape routes

## Resources

- [Official Docs](https://docs.react-joyride.com/)
- [GitHub](https://github.com/gilbarbara/react-joyride)
- [Demo](https://react-joyride.com/)
- [CodeSandbox Examples](https://codesandbox.io/s/react-joyride-demo)
