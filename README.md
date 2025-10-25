# Introduction of a Custom Hook (useFetch)

Instead of writing repetitive fetch logic in multiple components, a reusable custom hook (useFetch) was created.

# State Management with useState

Three states were introduced — data, loading, and error.

loading – for indicating progress,

data – for holding the fetched response,

error – for handling failures gracefully.

# Data Fetching with useEffect and useCallback

The actual fetch function was wrapped in a useCallback hook and executed inside useEffect.

useCallback prevents the fetch function from being recreated unnecessarily.

useEffect ensures the data fetching runs automatically whenever the URL changes.

# Error Handling and Response Validation

Added a check for response.ok and used try...catch for network errors.
