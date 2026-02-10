/**
 * ADVANCED REACT JOYRIDE EXAMPLES
 * 
 * This file contains advanced patterns and real-world examples
 * for using React Joyride in production applications.
 */

import React from 'react';
import { Step } from 'react-joyride';

// ============================================================================
// EXAMPLE 1: Multi-Page Tour
// ============================================================================
// For tours that span multiple pages/routes, you'll need to manage which
// steps to show based on the current page

export const multiPageTourSteps: Step[] = [
  // Page 1: Dashboard
  {
    target: '.dashboard-header',
    content: 'Welcome to your dashboard!',
    disableBeacon: true,
    placement: 'bottom',
  },
  {
    target: '.create-button',
    content: 'Click here to create a new project. We\'ll continue the tour there.',
    placement: 'left',
  },
  // Page 2: Create Project (these only show after navigation)
  {
    target: '.project-name-input',
    content: 'Enter your project name here',
    placement: 'right',
  },
  {
    target: '.submit-button',
    content: 'Submit to create your project!',
    placement: 'top',
  },
];

// Usage pattern for multi-page tours:
/*
const [currentPage, setCurrentPage] = useState('dashboard');
const [stepIndex, setStepIndex] = useState(0);

// Filter steps based on current page
const getStepsForPage = (page: string) => {
  if (page === 'dashboard') {
    return multiPageTourSteps.slice(0, 2);
  } else if (page === 'create') {
    return multiPageTourSteps.slice(2);
  }
  return [];
};

// When user clicks "create button", navigate and continue tour
const handleCreateClick = () => {
  setCurrentPage('create');
  setStepIndex(2); // Continue from step 2
};
*/

// ============================================================================
// EXAMPLE 2: Conditional Steps Based on User Permissions
// ============================================================================

interface UserPermissions {
  canDelete: boolean;
  canEdit: boolean;
  isAdmin: boolean;
}

export const getStepsForUser = (permissions: UserPermissions): Step[] => {
  const baseSteps: Step[] = [
    {
      target: '.dashboard',
      content: 'This is your main dashboard',
      disableBeacon: true,
    },
  ];

  // Only show edit step if user can edit
  if (permissions.canEdit) {
    baseSteps.push({
      target: '.edit-button',
      content: 'Click here to edit items',
      placement: 'bottom',
    });
  }

  // Only show delete step if user can delete
  if (permissions.canDelete) {
    baseSteps.push({
      target: '.delete-button',
      content: 'Remove items using this button',
      placement: 'bottom',
    });
  }

  // Admin-only features
  if (permissions.isAdmin) {
    baseSteps.push({
      target: '.admin-panel',
      content: 'Access admin controls here',
      placement: 'right',
    });
  }

  return baseSteps;
};

// ============================================================================
// EXAMPLE 3: Tracking Tour Completion with localStorage
// ============================================================================

export const TOUR_STORAGE_KEY = 'app-tour-completed';

export const hasCompletedTour = (): boolean => {
  return localStorage.getItem(TOUR_STORAGE_KEY) === 'true';
};

export const markTourAsCompleted = (): void => {
  localStorage.setItem(TOUR_STORAGE_KEY, 'true');
};

export const resetTour = (): void => {
  localStorage.removeItem(TOUR_STORAGE_KEY);
};

// Usage in component:
/*
const [runTour, setRunTour] = useState(false);

useEffect(() => {
  // Auto-start tour for new users
  if (!hasCompletedTour()) {
    setRunTour(true);
  }
}, []);

const handleJoyrideCallback = (data: CallBackProps) => {
  if (data.status === STATUS.FINISHED) {
    markTourAsCompleted();
  }
};
*/

// ============================================================================
// EXAMPLE 4: Analytics Integration
// ============================================================================

interface TourAnalytics {
  tourStarted: () => void;
  stepViewed: (stepIndex: number, stepTitle: string) => void;
  tourCompleted: () => void;
  tourSkipped: (stepIndex: number) => void;
}

export const createAnalyticsCallback = (analytics: TourAnalytics) => {
  return (data: any) => {
    const { action, index, status, type } = data;

    // Track tour start
    if (type === 'tour:start') {
      analytics.tourStarted();
    }

    // Track each step viewed
    if (type === 'step:after' || type === 'tooltip') {
      const stepTitle = data.step?.title || `Step ${index + 1}`;
      analytics.stepViewed(index, stepTitle);
    }

    // Track completion
    if (status === 'finished') {
      analytics.tourCompleted();
    }

    // Track skips
    if (action === 'skip') {
      analytics.tourSkipped(index);
    }
  };
};

// ============================================================================
// EXAMPLE 5: Feature Announcement Tours
// ============================================================================
// Show a tour highlighting new features after an app update

export const createFeatureAnnouncementTour = (version: string): Step[] => {
  return [
    {
      target: 'body',
      content: (
        <div>
          <h2>🎉 What's New in v{version}</h2>
          <p>Let us show you the exciting new features!</p>
        </div>
      ),
      placement: 'center',
      disableBeacon: true,
    },
    {
      target: '.new-feature-1',
      content: (
        <div>
          <span style={{ 
            background: '#4caf50', 
            color: 'white', 
            padding: '2px 8px', 
            borderRadius: '4px',
            fontSize: '12px',
            fontWeight: 'bold'
          }}>
            NEW
          </span>
          <h3>Dark Mode</h3>
          <p>Toggle between light and dark themes!</p>
        </div>
      ),
      placement: 'bottom',
    },
    {
      target: '.new-feature-2',
      content: (
        <div>
          <span style={{ 
            background: '#4caf50', 
            color: 'white', 
            padding: '2px 8px', 
            borderRadius: '4px',
            fontSize: '12px',
            fontWeight: 'bold'
          }}>
            NEW
          </span>
          <h3>Keyboard Shortcuts</h3>
          <p>Press Ctrl+K to open the command palette</p>
        </div>
      ),
      placement: 'left',
    },
  ];
};

// ============================================================================
// EXAMPLE 6: Context-Sensitive Help
// ============================================================================
// Different tours for different sections of the app

export const toursByContext: Record<string, Step[]> = {
  'dashboard': [
    {
      target: '.widget-container',
      content: 'Drag widgets to rearrange your dashboard',
    },
    {
      target: '.add-widget',
      content: 'Add new widgets from here',
    },
  ],
  'settings': [
    {
      target: '.profile-section',
      content: 'Update your profile information',
    },
    {
      target: '.notification-settings',
      content: 'Customize your notification preferences',
    },
  ],
  'billing': [
    {
      target: '.subscription-tier',
      content: 'View and change your subscription plan',
    },
    {
      target: '.payment-method',
      content: 'Manage your payment methods',
    },
  ],
};

// ============================================================================
// EXAMPLE 7: Progressive Disclosure Tour
// ============================================================================
// Tour that adapts based on user actions

export interface ProgressiveTourState {
  hasCreatedProject: boolean;
  hasInvitedUser: boolean;
  hasCustomizedSettings: boolean;
}

export const getNextTourStep = (state: ProgressiveTourState): Step | null => {
  if (!state.hasCreatedProject) {
    return {
      target: '.create-project',
      content: 'Start by creating your first project!',
      placement: 'bottom',
    };
  }
  
  if (!state.hasInvitedUser) {
    return {
      target: '.invite-button',
      content: 'Great! Now invite team members to collaborate',
      placement: 'left',
    };
  }
  
  if (!state.hasCustomizedSettings) {
    return {
      target: '.settings-link',
      content: 'Finally, customize your workspace settings',
      placement: 'right',
    };
  }
  
  // All steps complete
  return null;
};

// ============================================================================
// EXAMPLE 8: Custom Tooltip Components
// ============================================================================
// You can create completely custom tooltip designs

export const customTooltipStyles = {
  options: {
    primaryColor: '#667eea',
    textColor: '#2c3e50',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    overlayColor: 'rgba(0, 0, 0, 0.75)',
    zIndex: 10000,
  },
  tooltip: {
    fontSize: 16,
    padding: 0,
  },
  tooltipContainer: {
    textAlign: 'left' as const,
  },
  tooltipTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  tooltipContent: {
    padding: '24px',
    paddingTop: '0',
  },
  buttonNext: {
    backgroundColor: '#667eea',
    fontSize: 14,
    padding: '12px 24px',
    borderRadius: 8,
    fontWeight: 600,
    outline: 'none',
    border: 'none',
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
  beacon: {
    // Style the pulsing beacon
    inner: {
      backgroundColor: '#667eea',
    },
    outer: {
      backgroundColor: 'rgba(102, 126, 234, 0.2)',
      borderColor: '#667eea',
    },
  },
};

// ============================================================================
// EXAMPLE 9: Delayed Tour Start
// ============================================================================
// Wait for certain conditions before starting the tour

export const useDelayedTour = (delayMs: number = 1000) => {
  const [shouldRun, setShouldRun] = React.useState(false);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setShouldRun(true);
    }, delayMs);

    return () => clearTimeout(timer);
  }, [delayMs]);

  return shouldRun;
};

// Usage:
/*
const shouldRunTour = useDelayedTour(2000); // Wait 2 seconds

<Joyride
  run={shouldRunTour && !hasCompletedTour()}
  steps={steps}
/>
*/

// ============================================================================
// EXAMPLE 10: Tooltip with Video or Images
// ============================================================================

export const richMediaSteps: Step[] = [
  {
    target: '.video-player',
    content: (
      <div>
        <h3>How to Use the Video Player</h3>
        <video 
          width="300" 
          controls 
          style={{ borderRadius: '8px', marginTop: '12px' }}
        >
          <source src="/tutorial.mp4" type="video/mp4" />
        </video>
        <p style={{ marginTop: '12px', fontSize: '14px', color: '#666' }}>
          Watch this quick tutorial to learn the basics
        </p>
      </div>
    ),
    placement: 'right',
  },
  {
    target: '.image-editor',
    content: (
      <div>
        <h3>Image Editing Tools</h3>
        <img 
          src="/tools-screenshot.png" 
          alt="Tools demonstration"
          style={{ 
            width: '100%', 
            borderRadius: '8px', 
            marginTop: '12px' 
          }}
        />
        <p style={{ marginTop: '12px', fontSize: '14px' }}>
          Use these tools to enhance your images
        </p>
      </div>
    ),
    placement: 'left',
  },
];

// ============================================================================
// EXAMPLE 11: Keyboard Navigation
// ============================================================================
// Allow users to navigate tour with keyboard

export const useKeyboardNavigation = (
  run: boolean,
  stepIndex: number,
  totalSteps: number,
  setStepIndex: (index: number) => void,
  setRun: (run: boolean) => void
) => {
  React.useEffect(() => {
    if (!run) return;

    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' && stepIndex < totalSteps - 1) {
        setStepIndex(stepIndex + 1);
      } else if (e.key === 'ArrowLeft' && stepIndex > 0) {
        setStepIndex(stepIndex - 1);
      } else if (e.key === 'Escape') {
        setRun(false);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [run, stepIndex, totalSteps, setStepIndex, setRun]);
};

// ============================================================================
// Export everything for easy importing
// ============================================================================

export default {
  multiPageTourSteps,
  getStepsForUser,
  hasCompletedTour,
  markTourAsCompleted,
  resetTour,
  createAnalyticsCallback,
  createFeatureAnnouncementTour,
  toursByContext,
  getNextTourStep,
  customTooltipStyles,
  useDelayedTour,
  richMediaSteps,
  useKeyboardNavigation,
};
