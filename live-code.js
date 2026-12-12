// ["alice and bob love leetcode", "i think so too", "this is great thanks very much"];
// ["please wait", "continue to fight", "continue to win"]

function wordCount(arr) {
  return Math.max(...arr.map(str => str.split(" ").length));
}

console.log(wordCount(["please wait", "continue to fight", "continue to win"]));
console.log(wordCount(["alice and bob love leetcode", "i think so too", "this is great thanks very much"]));
