import classes from './NewTicket.module.css';

function NewTicket({addTicket, closeForm}) {
    return (
        
        <form className={classes.form} onSubmit={(event) => {
            event.preventDefault();
            const enteredName = event.target.title.value;
            const enteredDesc = event.target.description.value;
            addTicket(enteredName, enteredDesc) && closeForm();
        }}>
            <p className={classes.header}>New Ticket</p>
            <button className={classes.close} type="button" onClick={closeForm}>×</button>
            <p>
                <label className={classes.form.label} htmlFor="title">Name</label>
                <textarea id="title" rows="1"></textarea>
            </p>
            <p>
                <label htmlFor="description">Description</label>
                <textarea id="description" rows="5"></textarea>
            </p>
            <div className={classes.actions}>
                <button type="button" className={"button"} onClick={closeForm}>
                    Cancel
                </button>
                <button className={"button"} type="submit" >
                    Add Ticket
                </button>
            </div>
        
        </form>
        
        
    )
}

export default NewTicket;