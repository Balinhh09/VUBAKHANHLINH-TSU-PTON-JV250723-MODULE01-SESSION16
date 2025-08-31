function sum(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum;
}

const arr1 = [1, 2, 3, 4, 5, 6];
console.log(`Tổng của arr1 là: ${sum(arr1)}`);

const arr2 = [10, 20, 30, 40, 50];
console.log(`Tổng của arr2 là: ${sum(arr2)}`);

const arr3 = [1, 3, 5, 7, 9];
console.log(`Tổng của arr3 là: ${sum(arr3)}`);
