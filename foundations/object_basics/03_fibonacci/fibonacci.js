const fibonacci = function(num) {
    if (isNaN(num) || num <= 0){
        return "OOPS"
    }

    if (num < 3){
        return 1
    }

    let prev = 1;
    let curr = 2;
    for (let i = 3; i < num; i++){
        [curr, prev] = [curr + prev, curr]
    }

    return curr
};

// Do not edit below this line
module.exports = fibonacci;
