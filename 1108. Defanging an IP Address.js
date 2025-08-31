var address = "1.1.1.1";
var defangIPaddr = function (address = "1.1.1.1") {
  return address
    .split("")
    .map((dot) => (dot == "." ? "[.]" : dot))
    .join("");
};
console.log(defangIPaddr());
