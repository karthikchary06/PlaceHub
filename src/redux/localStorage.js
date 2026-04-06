const STORAGE_KEY = "placehub-redux";

export function loadState() {
  if (typeof window === "undefined") return undefined;

  try {
    const serializedState = window.localStorage.getItem(STORAGE_KEY);
    if (!serializedState) return undefined;

    return JSON.parse(serializedState);
  } catch (error) {
    console.error("Failed to load Redux state from localStorage:", error);
    return undefined;
  }
}

export function saveState(state) {
  if (typeof window === "undefined") return;

  try {
    const stateToPersist = {
      auth: state.auth,
      jobs: state.jobs,
      applications: state.applications,
      notifications: state.notifications,
    };

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToPersist));
  } catch (error) {
    console.error("Failed to save Redux state to localStorage:", error);
  }
}
