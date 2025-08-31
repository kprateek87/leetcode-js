function largestGoodInteger(num) {
  for (let i = 999; i >= 111; i -= 111) {
    if (num.includes(i)) return i.toString();
  }
  if (num.includes("000")) return "000";
  return "";
}
console.log(largestGoodInteger("2300019"));
