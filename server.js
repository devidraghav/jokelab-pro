const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;
const jokes = [
  { id: 1, category: 'Coding', setup: 'Why do programmers confuse Halloween and Christmas?', punchline: 'Because OCT 31 equals DEC 25.' },
  { id: 2, category: 'Coding', setup: 'Why did the developer bring a ladder to work?', punchline: 'To reach the next level of abstraction.' },
  { id: 3, category: 'Coding', setup: 'Why was the JavaScript developer calm during the storm?', punchline: 'They knew how to handle the event.' },
  { id: 4, category: 'Coding', setup: 'Why did the function break up with the loop?', punchline: 'It needed some space to return to itself.' },
  { id: 5, category: 'Coding', setup: 'Why did the CSS designer refuse to argue?', punchline: 'They preferred to keep things in line.' },
  { id: 6, category: 'Everyday', setup: 'Why did the calendar get promoted?', punchline: 'Its days were numbered, but it always showed up.' },
  { id: 7, category: 'Everyday', setup: 'Why did the coffee file a police report?', punchline: 'It got mugged.' },
  { id: 8, category: 'Everyday', setup: 'Why did the bicycle take a nap?', punchline: 'It was two-tired.' },
  { id: 9, category: 'Everyday', setup: 'Why was the broom late?', punchline: 'It overswept.' },
  { id: 10, category: 'Everyday', setup: 'What did one wall say to the other?', punchline: "I'll meet you at the corner." },
  { id: 11, category: 'School', setup: 'Why was the maths book so stressed?', punchline: 'It had too many problems.' },
  { id: 12, category: 'School', setup: 'Why did the student take a ruler to bed?', punchline: 'To see how long they slept.' },
  { id: 13, category: 'School', setup: 'Why did the pencil win an award?', punchline: 'It made a great point.' },
  { id: 14, category: 'School', setup: 'Why was the library so tall?', punchline: 'It had so many stories.' },
  { id: 15, category: 'School', setup: 'Why did the science teacher plant a light bulb?', punchline: 'They wanted to grow a bright idea.' }
];
app.disable('x-powered-by');
app.get('/api/jokes/random', (req, res) => {
  const category = typeof req.query.category === 'string' ? req.query.category : 'All';
  const excludeId = Number(req.query.exclude);
  if (!['All', 'Coding', 'Everyday', 'School'].includes(category)) {
    return res.status(400).json({ error: 'Invalid category' });
  }
  const pool = jokes.filter(j => category === 'All' || j.category === category);
  const choices = pool.filter(j => j.id !== excludeId);
  const eligible = choices.length ? choices : pool;
  const joke = eligible[Math.floor(Math.random() * eligible.length)];
  res.set('Cache-Control', 'no-store');
  return res.json(joke);
});
app.use(express.static(path.join(__dirname, 'public')));
app.listen(PORT, () => console.log(`JokeLab running at http://localhost:${PORT}`));
