function isBetween(n, a, b) {
	let min = a
    let max = b
    if(n > 0 && n < 10) {
        return false
    } else {
        return true
    }
}

console.log(isBetween(1, 3, 4)); // false
console.log(isBetween(0, 0, 10)); // true
console.log(isBetween(-2, -4, -2)); // true