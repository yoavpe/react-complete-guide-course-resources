import classes from './Ticket.module.css';
import { IoTrashBin } from "react-icons/io5";

function Ticket({id, name, description, removeTicket}) {
    return (
    <li className={classes.ticket}>
        <div className={classes.header}>
            <button className={classes.id}>{id}</button>
            <p className={classes.name}>{name}</p>
            
            <button className={classes.remove} type="button" onClick={() => removeTicket(id)}>
                <IoTrashBin />
            </button>
        </div>
        <p className={classes.description}>{description}</p>
    </li>
    );
}

export default Ticket;