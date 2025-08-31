function isPowerOfThree(n) {
  for (let i = 0; i < Number.MAX_SAFE_INTEGER; i++) {
    if (n == 3 ** i) {
      return true;
    } else if (n <= 3 ** i) {
      break;
    }
  }
  return false;
}

console.log(isPowerOfThree(-1));
