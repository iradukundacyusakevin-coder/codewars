function indexOf(head, value) {
    if (head.length > 0) {
        for (let i = 0; i < head.length; i++) {
            if (head[i] === value) {
                return i
            }
        }
    } else {
        return -1
    }

}
console.log(indexOf());  