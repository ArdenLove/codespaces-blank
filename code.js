//python -m http.server

let originalText = "diego diego diego diego diego diego diego diego v diego v v diegodiegodiegov "
function cleanText(text) {
  return text
    .replace(/[^\w\s]/g, '')  // remove punctuation
    .toLowerCase();            // convert to lowercase
}
console.log(cleanText(originalText))
let filterText = cleanText(originalText)
let allWords = []
let newWord = ""
for (let a = 0; a < filterText.length; a++) {
  if (filterText[a] != ' ') {
    newWord += filterText[a]
    //console.log(newWord)
  }

  if (filterText[a] == ' ' || a + 1 == filterText.length) {
    if (allWords.indexOf(newWord) == -1) {
      allWords.push(newWord)
    }
    newWord = ''
  }

}
console.log(allWords)


let freq = {};
for (let i = 0; i < allWords.length; i++) {
  freq[allWords[i]] = {};
}
console.log(freq)

for (let a = 0; a < allWords.length; a++) {
  let lastTime = -1
  for (let b = 0; b < filterText.length; b++) {
    //console.log(filterText.indexOf(allWords[a]+' ',lastTime)+allWords[a].length+1)
    //console.log(filterText.indexOf(' ',filterText.indexOf(allWords[a]+' ',lastTime)+allWords[a].length+1))
    //console.log(filterText.slice(filterText.indexOf(allWords[a],lastTime)+allWords[a].length+1 , filterText.indexOf(' ',filterText.indexOf(allWords[a]+' ',lastTime)+allWords[a].length+1)))
    //console.log(lastTime=filterText.indexOf(allWords[a],lastTime))
    if (Object.hasOwn(freq[allWords[a]], filterText.slice(filterText.indexOf(allWords[a], lastTime) + allWords[a].length + 1, filterText.indexOf(' ', filterText.indexOf(allWords[a] + ' ', lastTime) + allWords[a].length + 1)))&&filterText.slice(filterText.indexOf(allWords[a], lastTime) + allWords[a].length + 1, filterText.indexOf(' ', filterText.indexOf(allWords[a] + ' ', lastTime) + allWords[a].length + 1))!="") {
      freq[allWords[a]][filterText.slice(filterText.indexOf(allWords[a], lastTime) + allWords[a].length + 1, filterText.indexOf(' ', filterText.indexOf(allWords[a] + ' ', lastTime) + allWords[a].length + 1))]++
    } else if(filterText.slice(filterText.indexOf(allWords[a], lastTime) + allWords[a].length + 1, filterText.indexOf(' ', filterText.indexOf(allWords[a] + ' ', lastTime) + allWords[a].length + 1))!=""){
      freq[allWords[a]][filterText.slice(filterText.indexOf(allWords[a], lastTime) + allWords[a].length + 1, filterText.indexOf(' ', filterText.indexOf(allWords[a] + ' ', lastTime) + allWords[a].length + 1))] = 1
    }
    if (lastTime < filterText.indexOf(allWords[a] + ' ', lastTime) + allWords[a].length + 1) {
      lastTime = filterText.indexOf(allWords[a] + ' ', lastTime) + allWords[a].length + 1
      b = lastTime
    }


  }

}
//console.log(freq)

function sentence(number,word){
  let crate = word+' '
  let posableWord = []
  let temp = freq[crate.slice(0,crate.lastIndexOf(' '))]
  for(let a=0;a<Object.keys(temp).length;a++){
    for(let b=0;b<temp[Object.keys(temp)[a]];b++){
      console.log(temp[Object.keys(temp)[a]])
      posableWord.push(Object.keys(temp)[a])
    }
  }
  crate += posableWord[Math.round(Math.random()*(posableWord.length-1))]+' '
  //console.log(Object.keys(freq[crate.slice(0 , filterText.indexOf(' '))]))
  //console.log(posableWord)
  console.log(crate)
}
sentence(1,"diego");
//Object.keys(obj)["name", "age"]
//Object.values(obj)["Alice", 30]
//Object.entries(obj)[["name","Alice"], ...]