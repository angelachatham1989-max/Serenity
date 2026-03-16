/**
 * Utility for subtle haptic feedback using the Vibration API.
 * Patterns are designed to be gentle and supportive.
 */

const isVibrationEnabled = () => {
  if (typeof localStorage === 'undefined') return true;
  const setting = localStorage.getItem('serenity_vibration_enabled');
  return setting === null || setting === 'true';
};

export const haptics = {
  /**
   * A very light tap for standard interactions.
   */
  light: () => {
    if (isVibrationEnabled() && typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(10);
    }
  },

  /**
   * A slightly firmer tap for confirming a step.
   */
  medium: () => {
    if (isVibrationEnabled() && typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(20);
    }
  },

  /**
   * A double pulse for completing an entire exercise.
   */
  success: () => {
    if (isVibrationEnabled() && typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate([20, 50, 20]);
    }
  },

  /**
   * A soft rhythmic pulse for breathing or slow transitions.
   */
  pulse: () => {
    if (isVibrationEnabled() && typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(30);
    }
  },

  /**
   * A triple pulse for errors or warnings.
   */
  error: () => {
    if (isVibrationEnabled() && typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate([30, 40, 30, 40, 30]);
    }
  }
};
