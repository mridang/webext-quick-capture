/**
 * @file Validators that turn raw browser capture inputs into typed results.
 */
import type { Result } from './types.js';

export const validateActiveTab = (
  tab: chrome.tabs.Tab | undefined,
): Result<chrome.tabs.Tab & { id: number }> => {
  if (!tab) {
    return {
      success: false,
      failure: {
        type: 'CAPTURE_FAILED',
        message: 'No active tab found',
      },
    };
  }

  if (tab.id === undefined) {
    return {
      success: false,
      failure: {
        type: 'CAPTURE_FAILED',
        message: 'Tab ID is undefined',
      },
    };
  }

  return { success: true, value: { ...tab, id: tab.id } };
};

export const validateDataUrl = (dataUrl: string): Result<string> => {
  if (typeof dataUrl !== 'string' || !dataUrl.startsWith('data:')) {
    return {
      success: false,
      failure: {
        type: 'CAPTURE_FAILED',
        message: 'Invalid data URL',
      },
    };
  }

  return { success: true, value: dataUrl };
};
