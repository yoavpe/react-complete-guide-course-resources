const fs = require('node:fs/promises');
const { get } = require('node:http');

async function getStoredTickets() {
  const rawFileContent = await fs.readFile('tickets.json', { encoding: 'utf-8' });
  const data = JSON.parse(rawFileContent);
  const storedTickets = data.tickets ?? [];
  return storedTickets;
}

function storeTickets(tickets) {
  return fs.writeFile('tickets.json', JSON.stringify({ tickets: tickets || [] }));
}
async function removeTicket(id) {
  tickets = await getStoredTickets();
  console.log(`Current Tickets: ${JSON.stringify(tickets)}`);
  if (!tickets || tickets.length === 0) {
    console.log('No tickets to remove.');
    return;
  }
  if (!tickets.find((ticket) => ticket.id === id)) {
    console.log(`Ticket with ID: ${id} not found. No removal performed.`);
    throw new Error('Ticket not found');
  }
  const updatedTickets = tickets.filter((ticket) => ticket.id !== id);
  await storeTickets(updatedTickets);
}
exports.getStoredTickets = getStoredTickets;
exports.storeTickets = storeTickets;
exports.removeTicket = removeTicket;