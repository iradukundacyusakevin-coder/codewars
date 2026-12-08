function converter(mpg) {
    let conv = (mpg * 1.609344) / 4.54609188
    return conv
}

console.log(converter(30));