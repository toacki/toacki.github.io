const form = document.querySelector('#terminal-form');
const input = document.querySelector('#terminal-input');
const history = document.querySelector('#terminal-history');
const terminalBody = document.querySelector('.terminal-body');

function addLine(command) {
  const line = document.createElement('p');
  line.className = 'line';

  const prompt = document.createElement('span');
  prompt.className = 'prompt-symbol';
  prompt.textContent = '➜';

  const path = document.createElement('span');
  path.className = 'path';
  path.textContent = '~/projects';

  const text = document.createElement('span');
  text.className = 'command';
  text.textContent = command;

  line.append(prompt, path, text);
  history.append(line);
  return line;
}

function addResponse(text) {
  if (!text) return;
  const response = document.createElement('pre');
  response.className = 'terminal-response';
  response.textContent = text;
  history.append(response);
}

async function readLines(file, num) {
  
  response = await fetch(file);
  if (!response.ok){
    return 'Error reading tarot card.';
  };

  const text = await response.text();
  const lines = text.split(/\r?\n/);

  let i = 0;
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
    const filePath = './data/tarot.txt'; // Path to your text file

    let line = readLines(filePath, num)
        .then(line => line)
        .catch(err => {
            console.error('Error reading file:', err);
            return 'Error reading tarot card.';
        });
    
    return line;

}

async function runCommand(rawCommand) {
  const command = rawCommand.trim();
  if (!command) return;

  addLine(command);
  const [name, ...args] = command.split(/\s+/);
  let response = '';

  switch (name.toLowerCase()) {
    case 'help':
      response = 'Available commands: help, echo, ls, pwd, whoami, whoareu, date, clear, fate';
      break;
    case 'echo':
      response = args.join(' ');
      break;
    case 'ls':
      response = 'design-system/  playground/  README.md';
      break;
    case 'pwd':
      response = '/home/guest/projects';
      break;
    case 'whoami':
      response = 'guest';
      break;
    case 'whoareu':
      response = 'Who am I? \nOne name you have for me is The World, \nor you might call me The Universe, \nor perhaps God, \nor perhaps the Truth. \nI am all and I am one, so of course this also means that I am you.';
      break;
    case 'date':
      response = new Date().toString();
      break;
    case 'clear':
      history.replaceChildren();
      input.focus();
      return;
    case 'fate':
      response = await findCard();
      break;
    default:
      response = `${name}: command not found (try "help")`;
  }

  addResponse(response);
  terminalBody.scrollTop = terminalBody.scrollHeight;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  runCommand(input.value);
  input.value = '';
});

document.addEventListener('keydown', (event) => {
  if (event.ctrlKey && event.key.toLowerCase() === 'l') {
    event.preventDefault();
    history.replaceChildren();
    input.focus();
  }
});

terminalBody.addEventListener('click', (event) => {
  if (!event.target.closest('button, a')) input.focus();
});
