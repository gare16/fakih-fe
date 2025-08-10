const getItemFromLocalStorage = (key: string) => {
  if (typeof window === "undefined") {
    console.warn("localStorage is not available on the server.");
    return null;
  }

  const item = localStorage.getItem(key);
  return item ? item : null;
};

export default getItemFromLocalStorage;
