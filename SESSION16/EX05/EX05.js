let inputString = prompt("Mời nhập một chuỗi ký tự bất kỳ: ");

function isPalindrome(string) {
    let originalString = string.toLowerCase().split(' ').join('');
    let reverseString = originalString.split('').reverse().join('');
    return originalString === reverseString;
}

if (isPalindrome(inputString)) {
  alert(`"${inputString}" là chuỗi đối xứng.`);
} else {
  alert(`"${inputString}" không phải là chuỗi đối xứng.`);
}