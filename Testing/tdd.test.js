const isPalindrome = require("./tdd");

test("Check if abc is Palindrome - false", () => {
  const result = isPalindrome("abc");
  expect(result).toBe(false);
});

test("Check if aba is Palindrome - true", () => {
  const result = isPalindrome("aba");
  expect(result).toBe(true);
});

test("Check if no input is Palindrome - null", () => {
  const result = isPalindrome();
  expect(result).toBe(null);
});

test("Check if 123 is Palindrome - false", () => {
  const result = isPalindrome(123);
  expect(result).toBe(false);
});

test("Check if 121 is Palindrome - true", () => {
  const result = isPalindrome(121);
  expect(result).toBe(true);
});

test("Check if -121 is Palindrome - true", () => {
  const result = isPalindrome(-121);
  expect(result).toBe(true);
});

test("Check if single character a is Palindrome - true", () => {
  const result = isPalindrome("a");
  expect(result).toBe(true);
});

test("Check if null is Palindrome - null", () => {
  const result = isPalindrome(null);
  expect(result).toBe(null);
});

test("Check if Boolean, {}, ()=>{} is Palindrome - null", () => {
  const result = isPalindrome({});
  expect(result).toBe(null);
});

test("Check if Aba is Palindrome - true", () => {
  const result = isPalindrome("Aba");
  expect(result).toBe(true);
});

test("Check if `  aba ` is Palindrome - true", () => {
  const result = isPalindrome("   aba   ");
  expect(result).toBe(true);
});

test("Check if length>10 is Palindrome - null", () => {
  const result = isPalindrome("abcdefghijklmnopqrstuvwxyz");
  expect(result).toBe(null);
});

test("Check if multiple inputs is Palindrome - ignore the rest", () => {
  const result = isPalindrome("abcdefghijklmnopqrstuvwxyz", "hey");
  expect(result).toBe(null); //check
});
