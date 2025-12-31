const express = require('express');
const bodyParser = require('body-parser');

const { getStoredTickets, storeTickets, removeTicket} = require('./data/tickets');

const app = express();

app.use(bodyParser.json());

app.use((req, res, next) => {
  // Attach CORS headers
  // Required when using a detached backend (that runs on a different domain)
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

app.get('/tickets', async (req, res) => {
  const storedPosts = await getStoredTickets();
  // await new Promise((resolve, reject) => setTimeout(() => resolve(), 1500));
  res.json({ tickets: storedPosts });
});

app.get('/tickets/:id', async (req, res) => {
  const storedPosts = await getStoredTickets();
  const ticket = storedPosts.find((ticket) => ticket.id === req.params.id);
  res.json({ ticket });
});

app.post('/tickets', async (req, res) => {
  const existingTickets = await getStoredTickets();
  console.log(`req.body is: ${JSON.stringify(req.body)}`);
  const ticketData = req.body;
  const newTicket = {
    ...ticketData,
  };
  console.log(`New Ticket: ${JSON.stringify(newTicket)}`);
  const updatedPosts = [newTicket, ...existingTickets];
  await storeTickets(updatedPosts);
  res.status(201).json({ message: 'Stored new ticket.', ticket: newTicket });
});
app.post('/remove-ticket/:id', async (req, res) => {
  if (!req.params.id) {
    res.status(400).json({ message: 'Ticket ID is required.' });
    return;
  }
  const ticketId = req.params.id;
  const integerTicketId = parseInt(ticketId, 10);
  console.log(`Removing ticket with id: ${ticketId}`);
  removeTicket(integerTicketId).then(() => {
    res.status(200).json({ message: 'Ticket removed.' });
  }).catch((error) => {
    console.log(`Error removing ticket: ${error.message}`);
    res.status(500).json({ message: 'Failed to remove ticket.', error: error.message });
  });
});
app.listen(8080);
