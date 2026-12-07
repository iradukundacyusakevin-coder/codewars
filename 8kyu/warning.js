function warnTheSheep(queue) {
    for (let i = 0; i < queue.length; i += 1) {
        if ("wolf" && (queue.indexOf("wolf") < (queue.length - 1))) {
            return `Oi! Sheep number ${(queue.length) - (queue.indexOf("wolf") + 1)}! You are about to be eaten by a wolf!`
        } else if ("wolf" && (queue.indexOf("wolf") === (queue.length - 1))) {
            return "Pls go away and stop eating my sheep"
        }

    }
};
console.log(warnTheSheep(["sheep", "sheep", "sheep", "wolf", "sheep"]));