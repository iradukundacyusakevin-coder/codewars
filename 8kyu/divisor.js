function divisibleBy(numbers, divisor) {
    let arr = []
    for (i = 0; i < numbers.length; i += 1) {
        if (numbers[i] % divisor === 0) {
            arr.push(numbers[i])
        }

    }
    return arr
}
console.log(divisibleBy([1, 2, 3, 4, 5, 6], 2))