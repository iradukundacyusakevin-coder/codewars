function enough(cap, on, wait) {
    if (cap > on && cap - on > wait) {
        return 0
    } else {
        return (wait - 1) - ((cap - on) - 1)
    };
};