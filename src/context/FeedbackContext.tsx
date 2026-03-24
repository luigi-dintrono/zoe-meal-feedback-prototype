'use client';

import { createContext, useContext, useReducer, type ReactNode } from 'react';

interface FeedbackState {
  feelings: string[];
  eatingContext: string[];
  expandedDimensions: string[];
}

type Action =
  | { type: 'TOGGLE_FEELING'; id: string }
  | { type: 'TOGGLE_CONTEXT'; id: string }
  | { type: 'TOGGLE_DIMENSION'; id: string }
  | { type: 'RESET' };

const initialState: FeedbackState = {
  feelings: [],
  eatingContext: [],
  expandedDimensions: [],
};

function reducer(state: FeedbackState, action: Action): FeedbackState {
  switch (action.type) {
    case 'TOGGLE_FEELING':
      return {
        ...state,
        feelings: state.feelings.includes(action.id)
          ? state.feelings.filter((f) => f !== action.id)
          : [...state.feelings, action.id],
      };
    case 'TOGGLE_CONTEXT':
      return {
        ...state,
        eatingContext: state.eatingContext.includes(action.id)
          ? state.eatingContext.filter((c) => c !== action.id)
          : [...state.eatingContext, action.id],
      };
    case 'TOGGLE_DIMENSION':
      return {
        ...state,
        expandedDimensions: state.expandedDimensions.includes(action.id)
          ? state.expandedDimensions.filter((d) => d !== action.id)
          : [...state.expandedDimensions, action.id],
      };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

interface FeedbackContextValue extends FeedbackState {
  toggleFeeling: (id: string) => void;
  toggleContext: (id: string) => void;
  toggleDimension: (id: string) => void;
  reset: () => void;
}

const FeedbackContext = createContext<FeedbackContextValue | null>(null);

export function FeedbackProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const value: FeedbackContextValue = {
    ...state,
    toggleFeeling: (id) => dispatch({ type: 'TOGGLE_FEELING', id }),
    toggleContext: (id) => dispatch({ type: 'TOGGLE_CONTEXT', id }),
    toggleDimension: (id) => dispatch({ type: 'TOGGLE_DIMENSION', id }),
    reset: () => dispatch({ type: 'RESET' }),
  };

  return (
    <FeedbackContext.Provider value={value}>{children}</FeedbackContext.Provider>
  );
}

export function useFeedback() {
  const ctx = useContext(FeedbackContext);
  if (!ctx) throw new Error('useFeedback must be used within FeedbackProvider');
  return ctx;
}
