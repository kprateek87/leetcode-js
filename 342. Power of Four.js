function isPowerOfFour(n) {
  for (let i = 0; i < Number.MAX_SAFE_INTEGER; i++) {
    if (n == 4 ** i) {
      return true;
    } else if (n <= 4 ** i) {
      break;
    }
  }
  return false;
}

console.log(isPowerOfFour(16));
