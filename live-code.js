// ["alice and bob love leetcode", "i think so too", "this is great thanks very much"];
// ["please wait", "continue to fight", "continue to win"]

function wordCount(arr){
let max = 0;

for (let i = 0; i < arr.length; i++) {
  let space = " ";
  let count = 0;
  let str = arr[i];
  let pos = str.indexOf(space);
  while (pos !== -1) {
    let sub = str.substring(0, pos);
    str = str.substring(pos + space.length);
    count++;
    pos = str.indexOf(space);
  }
  count++;

  if (max < count) {
    max = count;
  }
}

return max;
}

console.log(wordCount(["please wait", "continue to fight", "continue to win"]))
console.log(wordCount(["alice and bob love leetcode", "i think so too", "this is great thanks very much"]))