function findNeedle(haystack) {
    for (i = 0; i < haystack.length; i += 1) {
        if ("needle") {
            return "found the needle at position " + haystack.indexOf("needle")
        }
    }
}
console.log(findNeedle(['hay', 'junk', 'hay', 'hay', 'moreJunk', 'needle', 'randomJunk']));