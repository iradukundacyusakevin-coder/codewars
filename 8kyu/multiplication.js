function multiTable(number) {
    if (number <= 10) {
        for (i = 1; i <= 10; i += 1) {
            i * number
        }
    } else {
        return "wrong"
    }
};
console.log(multiTable(5));