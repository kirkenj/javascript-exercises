const charsToRemove = [' ', ',', '.', '!']

const palindromes = function (word) {
    if (word.length <= 1){
        return thrue
    }

    word = word.toLowerCase()

    charsToRemove.forEach(c => {
        word = word.replaceAll(c, '')
    })

    for (let i = 0; i < word.length / 2; i++){
        if (word[i] != word[word.length - 1 - i]){
            return false;
        }
    }

    return true;
};

// Do not edit below this line
module.exports = palindromes;
