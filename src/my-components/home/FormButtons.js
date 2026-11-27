// import all dependencies, other components
import { Link } from 'react-router-dom';

// function component
function FormButtons() {
    
    // component ui: html rendering
    return(<>
        <input type='submit' className='btn me-3 text-dark bg-white' style={{width: '5em'}} value='SUBMIT' />
        <input type='reset' className='btn me-3 text-dark bg-white' style={{width: '5em'}} value='RESET' />
        <Link to='/Faq'> <input type='button' className='btn me-3 text-dark bg-white' style={{width: '5em'}} value='FAQ' /> </Link>
    </>);
}

// export this component to the entire app, can be re-used or hooked into other components
export default FormButtons;