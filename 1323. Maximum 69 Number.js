function maximum69Number(num) {
  let numStr = num.toString();
  let maxNum = num;

  for (let i = 0; i < numStr.length; i++) {
    let charArray = numStr.split("");
    if (charArray[i] === "6") {
      charArray[i] = "9";
    } else if (charArray[i] === "9") {
      charArray[i] = "6";
    }

    let newNum = parseInt(charArray.join(""), 10);
    maxNum = Math.max(maxNum, newNum);
  }

  return maxNum;
}

console.log(maximum69Number(9999));
