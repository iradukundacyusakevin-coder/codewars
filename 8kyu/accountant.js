function mango(quantity, price) {
    return quantity < 3 ? quantity * price : (quantity - (Math.floor(quantity / 3))) * price
};
console.log(mango(9, 5));