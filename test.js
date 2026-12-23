async function readLines(file, num) {
  
  response = await fetch(file);
  if (!response.ok) throw new Error(`HTTP error: ${response.status}`);

  const text = await response.text();
  const lines = text.split(/\r?\n/);

  let i = 0;
  console.log('made it here')
  for (const line of lines) {
    console.log(line);
    if (i === num) {
      return line;
    }
    i++;
  }
}

function findCard() {
    const num = Math.floor(Math.random() * 12); // e.g., 0.4829104
    const filePath = 'file:///C:/git/tarot-pull/toacki.github.io/data/tarot.txt'; // Path to your text file

    return readLines(filePath, num)
        .then(line => line)
        .catch(err => {
            console.error('Error reading file:', err);
            return 'Error reading tarot card.';
        });

}

findCard().then(card => {
    console.log(`Selected card: ${card}`);
});