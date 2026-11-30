function hello(name) {
    if (name) {
        return "hello," + " " + name[0].toUpperCase() + name.slice(1).toLowerCase()
    } else {
        return "hello, world!"
    }

};

console.log(hello("kEVIB"))