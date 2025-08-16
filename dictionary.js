class Dictionary {
    constructor(wordsArray) {
        this.hashset = new Set(wordsArray)
    }
    isInDict = (word) => {
        return this.hashset.has(word);
    }
}

const dic = new Dictionary(["cat", "car", "bar"]);

console.log(dic.isInDict("cat"));
console.log(dic.isInDict("bat"));