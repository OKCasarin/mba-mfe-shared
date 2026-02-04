export function eventService() {
  function emitEvent(name, data) {
    dispatchEvent(new CustomEvent(name, {
      detail: data,
    })); 
  }

  function listenEvent(name, cb) {
    window.addEventListener(name, cb)
  }

  return {
    emitEvent,
    listenEvent,
  }
}