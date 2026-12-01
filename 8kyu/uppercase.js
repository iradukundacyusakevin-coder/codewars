String.prototype.isUpperCase = function () {
    let convert = String(this)
    let capitalized = this.toUpperCase()
    if (convert === capitalized) {
        return true
    } else {
        return false
    };
};