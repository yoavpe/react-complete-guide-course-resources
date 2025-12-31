import PageHeader from '../page-header/PageHeader.jsx';
import TicketList from '../tickets-list/TicketList.jsx';
import { useEffect, useState } from 'react';


function checkValidTicket(name, description, tickets, index) {
    if (index > 9) {
        return false;
    }
    if (name.trim().length === 0 || description.trim().length === 0) {
        return false;
    }
    if (tickets.find(ticket => ticket.name === name && ticket.description === description)) {
        return false;
    }
    return true;
}


function TicketPageMain() {
    const [tickets, setTickets] = useState([]);
    const [index, setIndex] = useState(0);
    const [modalVisible, setModalVisible] = useState(false);
    const [reload, setReload] = useState(false);
    function addTicket(name, description) {
        if (!checkValidTicket(name, description, tickets)) {
            return false;
        }
        else {
            fetch('http://localhost:8080/tickets', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    id: index,
                    name,
                    description,
                }),
            }).then(response => {
                if (!response.ok) {
                    throw new Error('Failed to add ticket');
                }
                else {
                    setReload((prev) => !prev);
                    return response.json();
                }
            }).catch(error => {
                console.error('Error:', error);
            });
        }


        return true;
    };

    function fetchTickets() {
        fetch('http://localhost:8080/tickets')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Failed to fetch tickets');
                };
                return response.json();
            })
            .then(data => {
                console.log(`DATA IS: ${JSON.stringify(data)}`);
                setTickets(data.tickets);
            })
            .catch(error => {
                console.error('Error:', error);
            });
    }

    function removeTicket(id) {
        fetch(`http://localhost:8080/remove-ticket/${id}`, {
            method: 'POST',
        }).then(response => {
            if (!response.ok) {
                throw new Error('Failed to remove ticket');
            }
            else {
                setReload((prev) => !prev);
            }
        }).catch(error => {
            console.error('Error:', error);
        });
    };


    useEffect(() => {
        fetchTickets();
    }, [reload]);
    useEffect(() => {
        setIndex(tickets.map(ticket => ticket.id).reduce((a, b) => Math.max(a, b), -1) + 1 || 1) ;
    }, [tickets]);

    return (
        <>
            <PageHeader modalVisible={modalVisible} setModalVisible={setModalVisible} addTicket={addTicket} index={tickets.length} />
            <TicketList
                tickets={tickets}
                removeTicket={removeTicket}
            />
        </>
    );
}

export default TicketPageMain;
