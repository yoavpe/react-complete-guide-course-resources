const fs = require('node:fs/promises');

async function getStoredTickets() {
  const rawFileContent = await fs.readFile('tickets.json', { encoding: 'utf-8' });
  const data = JSON.parse(rawFileContent);
  const storedTickets = data.tickets ?? [];
  return storedTickets;
}

function storeTickets(tickets) {
  return fs.writeFile('tickets.json', JSON.stringify({ tickets: tickets || [] }));
}

exports.getStoredTickets = getStoredTickets;
exports.storeTickets = storeTickets;