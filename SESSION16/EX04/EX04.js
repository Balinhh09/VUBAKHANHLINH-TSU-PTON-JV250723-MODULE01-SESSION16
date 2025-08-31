function isEven(number) {
    return number % 2 === 0;
}

let number = +prompt("Mời nhập vào một số bất kỳ: ");

if (isEven(number)) {
    alert(`${number} là số chẵn`);
} else {
    alert(`${number} là số lẻ`);
}
