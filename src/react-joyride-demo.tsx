import React, { useState, useCallback } from 'react';
import Joyride, { STATUS, ACTIONS, EVENTS } from 'react-joyride';
import type { CallBackProps, Step } from 'react-joyride';

/**
 * REACT JOYRIDE TUTORIAL DEMO
 * 
 * This demo teaches you how to use React Joyride - a library for creating
 * interactive product tours and onboarding experiences.
 * 
 * KEY CONCEPTS:
 * 1. Steps: Define tour stops with target selectors and content
 * 2. Callbacks: Handle user interactions and tour state changes
 * 3. Styling: Customize the appearance of tooltips
 * 4. Control: Programmatically start/stop/reset tours
 */

const JoyrideDemo: React.FC = () => {
  // STATE MANAGEMENT
  // run: Controls whether the tour is active
  // stepIndex: Tracks which step the user is on
  // tourKey: Forces Joyride to reset when changed
  const [run, setRun] = useState<boolean>(false);
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [tourKey, setTourKey] = useState<number>(0);

  // DEMO APP STATE
  // These are just for demonstration purposes
  const [likes, setLikes] = useState<number>(0);
  const [showSettings, setShowSettings] = useState<boolean>(false);

  /**
   * DEFINING TOUR STEPS
   * 
   * Each step is an object with:
   * - target: CSS selector for the element to highlight
   * - content: What to show in the tooltip (can be JSX)
   * - placement: Where to position tooltip (top, bottom, left, right, etc.)
   * - disableBeacon: Skip the pulsing beacon animation
   * - styles: Custom styles for this specific step
   */
  const steps: Step[] = [
    {
      target: 'body',
      content: (
        <div>
          <h2 style={{ marginTop: 0, color: '#2c3e50' }}>Welcome to React Joyride! 🎉</h2>
          <p>This interactive tour will teach you how to create guided tours in your React apps.</p>
          <p style={{ fontSize: '14px', color: '#7f8c8d' }}>
            Click "Next" to begin the tour, or "Skip" to explore on your own.
          </p>
        </div>
      ),
      placement: 'center',
      // disableBeacon removes the pulsing dot that appears before showing the tooltip
      disableBeacon: true,
    },
    {
      target: '.header-section',
      content: (
        <div>
          <h3 style={{ marginTop: 0 }}>Step 1: Target Elements</h3>
          <p>Each step targets an element using a CSS selector.</p>
          <code style={{ 
            background: '#f4f4f4', 
            padding: '4px 8px', 
            borderRadius: '4px',
            display: 'block',
            margin: '8px 0'
          }}>
            target: '.header-section'
          </code>
          <p style={{ fontSize: '14px' }}>
            You can use class names, IDs, or any valid CSS selector!
          </p>
        </div>
      ),
      placement: 'bottom',
    },
    {
      target: '.like-button',
      content: (
        <div>
          <h3 style={{ marginTop: 0 }}>Step 2: Interactive Elements</h3>
          <p>Tours work great with interactive elements. Try clicking the heart!</p>
          <p style={{ fontSize: '14px', color: '#7f8c8d' }}>
            The tour continues even when users interact with your app.
          </p>
        </div>
      ),
      placement: 'right',
      // Spotlight creates a focus effect around the target
      spotlightClicks: true,
    },
    {
      target: '.settings-toggle',
      content: (
        <div>
          <h3 style={{ marginTop: 0 }}>Step 3: Dynamic Content</h3>
          <p>Click this button to reveal hidden content, then proceed to the next step.</p>
        </div>
      ),
      placement: 'left',
      spotlightClicks: true,
    },
    {
      target: '.settings-panel',
      content: (
        <div>
          <h3 style={{ marginTop: 0 }}>Step 4: Conditional Steps</h3>
          <p>This panel was hidden until you clicked the settings button!</p>
          <p style={{ fontSize: '14px', color: '#7f8c8d' }}>
            You can create dynamic tours that respond to user actions.
          </p>
        </div>
      ),
      placement: 'bottom',
    },
    {
      target: '.code-example',
      content: (
        <div>
          <h3 style={{ marginTop: 0 }}>Step 5: Custom Styling</h3>
          <p>You can customize every aspect of the tooltip appearance:</p>
          <ul style={{ fontSize: '14px', paddingLeft: '20px' }}>
            <li>Colors and backgrounds</li>
            <li>Typography and spacing</li>
            <li>Border radius and shadows</li>
            <li>Button styles</li>
          </ul>
        </div>
      ),
      placement: 'top',
      // Custom styles for this specific step
      styles: {
        options: {
          primaryColor: '#e74c3c',
          textColor: '#2c3e50',
        },
      },
    },
    {
      target: '.restart-button',
      content: (
        <div>
          <h3 style={{ marginTop: 0 }}>Tour Complete! 🎊</h3>
          <p>You've learned the basics of React Joyride:</p>
          <ul style={{ fontSize: '14px', paddingLeft: '20px', lineHeight: '1.6' }}>
            <li>✓ Defining tour steps</li>
            <li>✓ Targeting elements</li>
            <li>✓ Handling callbacks</li>
            <li>✓ Custom styling</li>
            <li>✓ Dynamic content</li>
          </ul>
          <p style={{ fontSize: '14px', marginTop: '12px' }}>
            Click the button below to restart the tour anytime!
          </p>
        </div>
      ),
      placement: 'top',
    },
  ];

  /**
   * CALLBACK HANDLER
   * 
   * This function is called whenever something happens in the tour:
   * - User clicks next/back/skip
   * - Tour finishes
   * - User closes the tooltip
   * 
   * The CallBackProps object contains:
   * - action: What the user did (e.g., 'next', 'prev', 'skip', 'close')
   * - index: Current step index
   * - status: Tour status (e.g., 'running', 'finished', 'skipped')
   * - type: Event type (e.g., 'step:after', 'tour:end')
   */
  const handleJoyrideCallback = useCallback((data: CallBackProps) => {
    const { action, index, status, type } = data;

    console.log('Joyride Event:', { action, index, status, type });

    // Check if the tour has finished or been skipped
    if ([STATUS.FINISHED, STATUS.SKIPPED].includes(status as any)) {
      // Tour ended - reset state
      setRun(false);
      setStepIndex(0);
    } else if (type === EVENTS.STEP_AFTER) {
      // User clicked next or back
      setStepIndex(index + (action === ACTIONS.PREV ? -1 : 1));
    }

    // Special handling for step 4 - ensure settings panel is open
    if (index === 4 && !showSettings) {
      setShowSettings(true);
    }
  }, [showSettings]);

  /**
   * START TOUR FUNCTION
   * 
   * This function starts the tour from the beginning
   * We reset the tour by incrementing the key, which forces Joyride to remount
   */
  const startTour = () => {
    setRun(true);
    setStepIndex(0);
    setTourKey(prev => prev + 1);
    setShowSettings(false);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '40px 20px',
      fontFamily: '"Playfair Display", Georgia, serif'
    }}>
      {/**
       * JOYRIDE COMPONENT
       * 
       * This is the main Joyride component that powers the tour.
       * 
       * Props:
       * - key: Forces remount when changed (useful for restarting)
       * - steps: Array of step objects
       * - run: Boolean to start/stop the tour
       * - stepIndex: Current step (for controlled mode)
       * - continuous: Shows next/back buttons automatically
       * - scrollToFirstStep: Auto-scrolls to first step
       * - showSkipButton: Shows the skip button
       * - showProgress: Shows step counter (e.g., "2/7")
       * - callback: Function called on tour events
       * - styles: Global styles for all tooltips
       */}
      <Joyride
        key={tourKey}
        steps={steps}
        run={run}
        stepIndex={stepIndex}
        continuous
        scrollToFirstStep
        showSkipButton
        showProgress
        callback={handleJoyrideCallback}
        styles={{
          // Global styling for all tooltips
          options: {
            primaryColor: '#667eea',
            textColor: '#2c3e50',
            backgroundColor: '#ffffff',
            borderRadius: 12,
            arrowColor: '#ffffff',
            overlayColor: 'rgba(0, 0, 0, 0.7)',
            zIndex: 10000,
          },
          tooltip: {
            fontSize: 16,
            padding: 24,
          },
          tooltipContent: {
            padding: '12px 0',
          },
          buttonNext: {
            backgroundColor: '#667eea',
            fontSize: 14,
            padding: '10px 20px',
            borderRadius: 8,
            fontWeight: 600,
          },
          buttonBack: {
            color: '#667eea',
            fontSize: 14,
            marginRight: 12,
            fontWeight: 600,
          },
          buttonSkip: {
            color: '#95a5a6',
            fontSize: 14,
          },
        }}
      />

      {/* DEMO APP UI */}
      <div style={{
        maxWidth: '900px',
        margin: '0 auto',
        background: 'rgba(255, 255, 255, 0.95)',
        borderRadius: '20px',
        padding: '40px',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
      }}>
        {/* Header Section */}
        <header className="header-section" style={{
          textAlign: 'center',
          marginBottom: '40px',
          paddingBottom: '30px',
          borderBottom: '2px solid #ecf0f1',
        }}>
          <h1 style={{
            fontSize: '48px',
            margin: '0 0 16px 0',
            color: '#2c3e50',
            fontWeight: 700,
          }}>
            React Joyride Demo
          </h1>
          <p style={{
            fontSize: '20px',
            color: '#7f8c8d',
            margin: 0,
            fontFamily: 'system-ui, sans-serif',
          }}>
            Learn how to create interactive product tours
          </p>
        </header>

        {/* Interactive Section */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '30px',
          marginBottom: '40px',
        }}>
          {/* Like Button Demo */}
          <div style={{
            background: 'linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%)',
            padding: '30px',
            borderRadius: '16px',
            textAlign: 'center',
          }}>
            <h3 style={{ marginTop: 0, color: '#2c3e50' }}>Interactive Element</h3>
            <button
              className="like-button"
              onClick={() => setLikes(prev => prev + 1)}
              style={{
                background: likes > 0 ? '#e74c3c' : '#ffffff',
                color: likes > 0 ? '#ffffff' : '#e74c3c',
                border: '3px solid #e74c3c',
                padding: '16px 32px',
                fontSize: '24px',
                borderRadius: '12px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                fontWeight: 'bold',
              }}
            >
              ❤️ {likes}
            </button>
          </div>

          {/* Settings Toggle Demo */}
          <div style={{
            background: 'linear-gradient(135deg, #a29bfe 0%, #6c5ce7 100%)',
            padding: '30px',
            borderRadius: '16px',
            textAlign: 'center',
          }}>
            <h3 style={{ marginTop: 0, color: '#ffffff' }}>Dynamic Content</h3>
            <button
              className="settings-toggle"
              onClick={() => setShowSettings(prev => !prev)}
              style={{
                background: '#ffffff',
                color: '#6c5ce7',
                border: 'none',
                padding: '16px 32px',
                fontSize: '18px',
                borderRadius: '12px',
                cursor: 'pointer',
                fontWeight: 'bold',
              }}
            >
              ⚙️ {showSettings ? 'Hide' : 'Show'} Settings
            </button>
          </div>
        </div>

        {/* Conditional Settings Panel */}
        {showSettings && (
          <div
            className="settings-panel"
            style={{
              background: 'linear-gradient(135deg, #74b9ff 0%, #0984e3 100%)',
              padding: '30px',
              borderRadius: '16px',
              marginBottom: '40px',
              color: '#ffffff',
            }}
          >
            <h3 style={{ marginTop: 0 }}>Settings Panel</h3>
            <p style={{ fontFamily: 'system-ui, sans-serif', lineHeight: '1.6' }}>
              This panel appears dynamically! React Joyride can highlight elements
              that are conditionally rendered or created on-the-fly.
            </p>
            <div style={{
              display: 'flex',
              gap: '20px',
              marginTop: '20px',
            }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <input type="checkbox" />
                <span>Enable notifications</span>
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <input type="checkbox" />
                <span>Dark mode</span>
              </label>
            </div>
          </div>
        )}

        {/* Code Example Section */}
        <div
          className="code-example"
          style={{
            background: '#2c3e50',
            color: '#ecf0f1',
            padding: '30px',
            borderRadius: '16px',
            marginBottom: '40px',
          }}
        >
          <h3 style={{ marginTop: 0 }}>Quick Start Code</h3>
          <pre style={{
            background: '#34495e',
            padding: '20px',
            borderRadius: '8px',
            overflow: 'auto',
            fontSize: '14px',
            fontFamily: 'Monaco, monospace',
          }}>
{`import Joyride from 'react-joyride';

const steps = [
  {
    target: '.my-element',
    content: 'This is my tooltip!',
    placement: 'bottom',
  },
];

<Joyride
  steps={steps}
  run={true}
  continuous
  showSkipButton
/>`}
          </pre>
        </div>

        {/* Control Buttons */}
        <div style={{ textAlign: 'center' }}>
          <button
            className="restart-button"
            onClick={startTour}
            style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: '#ffffff',
              border: 'none',
              padding: '18px 48px',
              fontSize: '20px',
              borderRadius: '12px',
              cursor: 'pointer',
              fontWeight: 'bold',
              boxShadow: '0 8px 20px rgba(102, 126, 234, 0.4)',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 12px 28px rgba(102, 126, 234, 0.5)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 8px 20px rgba(102, 126, 234, 0.4)';
            }}
          >
            🚀 Start Tour
          </button>
        </div>

        {/* Learning Resources */}
        <div style={{
          marginTop: '50px',
          padding: '30px',
          background: 'linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%)',
          borderRadius: '16px',
        }}>
          <h3 style={{ marginTop: 0, color: '#2c3e50' }}>What You'll Learn:</h3>
          <ul style={{
            fontFamily: 'system-ui, sans-serif',
            lineHeight: '2',
            color: '#2c3e50',
          }}>
            <li><strong>Steps Configuration:</strong> How to define tour steps with targets and content</li>
            <li><strong>Callbacks:</strong> Handling tour events and user interactions</li>
            <li><strong>Styling:</strong> Customizing tooltip appearance globally and per-step</li>
            <li><strong>State Management:</strong> Controlling the tour programmatically</li>
            <li><strong>Dynamic Tours:</strong> Creating tours that respond to user actions</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default JoyrideDemo;
