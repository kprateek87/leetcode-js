function reorderedPowerOf2(n) {
  for (let i = 0; i < Number.MAX_SAFE_INTEGER; i++) {
    if (n == 2 ** i) {
      return true;
    } else if (n <= 2 ** i) {
      break;
    }
  }
  return false;
}

console.log(reorderedPowerOf2(16));
