export function fetchAdd(item) {
    return new Promise((res, rej) => setTimeout(res, 2000, item));
  }