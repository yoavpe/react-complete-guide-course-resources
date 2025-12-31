import { MdPostAdd, MdMessage} from 'react-icons/md';
import Modal from '../../utils/Modal.jsx';
import NewTicket from '../new-ticket-form/NewTicket.jsx';
import './PageHeader.module.css'

function PageHeader({modalVisible, setModalVisible, addTicket, index}) {

  return (
    <>
        <header >
            <h1 >
                <MdMessage />
                Sticky Notes Wall
            </h1>
            <button className="button" type="button" onClick={() => setModalVisible(true)} disabled={index > 100}> 
                <MdPostAdd />
                New Ticket
            </button>
        </header>
        {modalVisible ?
            <Modal closeModal={() => setModalVisible(false)}>
                <NewTicket addTicket={addTicket} closeForm={() => setModalVisible(false)}/>
            </Modal>
            : index > 15 &&  <p>Ticket limit reached. Please remove existing tickets to add new ones.</p>
        }
    </>
  )
}

export default PageHeader;