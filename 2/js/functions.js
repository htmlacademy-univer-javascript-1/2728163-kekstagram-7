const checkLength = (string, maxLength) => string.length <= maxLength;

checkLength('проверяемая строка', 20); // true
checkLength('проверяемая строка', 18); // true
checkLength('проверяемая строка', 10); // false

const isPalindrome = (string) => {
  const normalized = string.toLowerCase().replaceAll(' ', '');
  const reversed = [...normalized].reverse().join('');
  return normalized === reversed;
};

isPalindrome('топот');  // true
isPalindrome('ДовОд');   // true
isPalindrome('Кекс');    // false
