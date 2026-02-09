function isSpecialNumber(num) {
    let n = num, sumOfDigits = 0;
    let len = num.toString().length
    while(n) {
        sumOfDigits += ((n%10) ** len)
        n = Math.trunc(n/10);
    }

    return sumOfDigits == num;
}

console.log(isSpecialNumber(153));
console.log(isSpecialNumber(370));
console.log(isSpecialNumber(123));
console.log(isSpecialNumber(9474));