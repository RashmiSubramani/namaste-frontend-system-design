function isPalindrome(x) {
  if (!x) return null;
  if (typeof x === "number") {
    x = Math.abs(x).toString();
  }
  if (
    typeof x === "boolean" ||
    typeof x === "object" ||
    typeof x === "function"
  )
    return null;
  if (typeof x !== "string") return false;

  if (x.length > 10) return null;
  if (x.length === 1) return true;
  x = x.toLowerCase().trim();
  const reverse = x.split("").reverse().join("");
  return reverse === x;
}

module.exports = isPalindrome;
