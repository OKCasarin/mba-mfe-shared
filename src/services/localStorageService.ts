export function localStorageService() {
  function setItem(key: string, value: string) {
    window.localStorage.setItem(key, value);
  }

  function getItem(key: string) {
    return window.localStorage.getItem(key);
  }

  return {
    getItem,
    setItem,
  }
}