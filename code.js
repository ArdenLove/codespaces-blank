/*

python -m http.server

The bright yellow sun rises slowly over the quiet mountains, signaling the start of day.
She carefully packed her blue suitcase, making sure to bring everything for the beach vacation.
Working hard on the project, they decided to order pizza because they were very hungry.
The old oak tree in the backyard provides shade for the family during hot summers.
After finishing his homework, the young boy went outside to play soccer with his friends.
The fast blue car drove down the empty highway while the sun was setting quickly.
She decided to read a new book, but she fell asleep before reaching the chapter.
My grandmother makes delicious apple pie every Sunday, and the whole family gathers to eat.
He carefully painted the wooden fence, but the heavy rain washed all the paint away.
The library is a quiet place to study, but sometimes people speak loudly in halls.
*/
//let originalText = "That that is, is; that that is not, is not; is that it? It is."
let originalText = "The Proletariat originated in the industrial revolution, which took place in England in the last half of the last (18th) century, and which has since then been repeated in all the civilized countries of the world. This industrial revolution was precipitated by the discovery of the steam engine, various spinning machines, the mechanical loom, and a whole series of other mechanical devices. These machines, which were very expensive and hence could be bought only by big capitalists, altered the whole mode of production and displaced the former workers, because the machines turned out cheaper and better commodities than the workers could produce with their inefficient spinning wheels and handlooms. The machines delivered industry wholly into the hands of the big capitalists and rendered entirely worthless the meagre property of the workers (tools, looms, etc.). The result was that the capitalists soon had everything in their hands and nothing remained to the workers. This marked the introduction of the factory system into the textile industry. Once the impulse to the introduction of machinery and the factory system had been given, this system spread quickly to all other branches of industry, especially cloth- and book-printing, pottery, and the metal industries. Labor was more and more divided among the individual workers so that the worker who previously had done a complete piece of work now did only a part of that piece. This division of labor made it possible to produce things faster and cheaper. It reduced the activity of the individual worker to simple, endlessly repeated mechanical motions which could be performed not only as well but much better by a machine. In this way, all these industries fell, one after another, under the dominance of steam, machinery, and the factory system, just as spinning and weaving had already done. But at the same time, they also fell into the hands of big capitalists, and their workers were deprived of whatever independence remained to them. Gradually, not only genuine manufacture but also handicrafts came within the province of the factory system as big capitalists increasingly "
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
  let lastTime = 0;
  while (lastTime < filterText.length) {
    let pos = filterText.indexOf(allWords[a] + ' ', lastTime);
    if (pos === -1) break;

    let nextSpacePos = filterText.indexOf(' ', pos + allWords[a].length + 1);
    let nextWord;
    if (nextSpacePos === -1) {
      nextWord = filterText.slice(pos + allWords[a].length + 1)
    } else {
      nextWord = filterText.slice(pos + allWords[a].length + 1, nextSpacePos)
    }

    if (nextWord !== "") {
      freq[allWords[a]][nextWord] = (freq[allWords[a]][nextWord] || 0) + 1;
    }

    lastTime = pos + allWords[a].length + 1;
  }
}
//console.log(freq)

function sentence(number, word) {
  let crate = word + ' '
  let curentWord = word


  for (let z = 0; z < number; z++) {
    let posableWord = []
    let temp = freq[curentWord]
    console.log(freq)
    console.log(freq["is"])
    console.log("this is temp " + temp)
    for (let a = 0; a < Object.keys(temp).length; a++) {
      for (let b = 0; b < temp[Object.keys(temp)[a]]; b++) {
        console.log(temp[Object.keys(temp)[a]])
        posableWord.push(Object.keys(temp)[a])
      }
    }
    curentWord = posableWord[Math.round(Math.random() * (posableWord.length - 1))]
    crate += curentWord + ' '

    console.log(crate)
  }
}
sentence(8, "communism");
//Object.keys(obj)["name", "age"]
//Object.values(obj)["Alice", 30]
//Object.entries(obj)[["name","Alice"], ...]