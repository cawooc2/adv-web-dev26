// import all dependencies, other components
import { Link } from 'react-router-dom';

// function component
function Header() {

    const headerStyle = {
        minHeight: '15vh',
        backgroundColor: '#2c3e50'
    };
    const taglineStyle = {
        minHeight: '15vh',
        backgroundColor: '#2c3e50'
    }

    // component ui: html rendering
    return(<>
    <header className='row' style={headerStyle}>
        <div className='col-12 col-lg-8 text-center text-white d-flex justify-content-center 
            align-items-center' style={taglineStyle}> Phone Fix Booking System
        </div>

        <div className='col-12 col-lg-4'>
            <div className='row'>
                {/* button one */}
                <Link to='/' className='col-12 col-md-6 col-lg-6 bg-info p-0 m-0 border border-dark
                        text-center text-white' style={{textDecoration: 'none'}}>HOME</Link>
                {/* button two */}
                <Link to='/advancedJS' className='col-12 col-md-6 col-lg-6 bg-info p-0 m-0 border  border-dark
                        text-center text-white' style={{textDecoration: 'none'}}>EXTENSION</Link>
            </div>
        </div>
    </header>
    </>);
}

// export this component to the entire app, can be re-used or hooked into other components
export default Header;