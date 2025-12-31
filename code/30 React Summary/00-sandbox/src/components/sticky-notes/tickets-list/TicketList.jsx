import Ticket from "../ticket/Ticket";
import classes from './TicketList.module.css';


function TicketList({tickets, removeTicket}) {    
    return (
        <ul className={classes.ticketslist}>
            {tickets.sort((t1, t2) => t1.id > t2.id).map((ticket) => (
                <Ticket key={ticket.id} id={ticket.id} name={ticket.name} description={ticket.description} removeTicket={removeTicket} />
            ))}
        </ul>
    );
}

export default TicketList;