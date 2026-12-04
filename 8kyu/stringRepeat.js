function repeatStr(n, s) {
    return n >= 0 ? s.repeat(n) : "wrong"
}

console.log(repeatStr(-1, "Hello"));