function fakeBin(x) {
    let arr = x.split("");
    let coll = [];
    for (i = 0; i < arr.length; i += 1) {
        if (arr[i] < 5) {
            coll.push("0")
        } else {
            coll.push("1")
        }
    }
    return coll.join("");
}
console.log(fakeBin('5385593107843568'))