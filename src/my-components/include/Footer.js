// function component
function Footer() {
    const footerStyle = {
        minHeight: '10vh',
        fontSize: '1.2em',
        color: 'white',
        backgroundColor: '#2c3e50',
        /* centralize item both vertical AND horizontal */
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
    };

    // component ui: html rendering
    return(<>
        <footer style={footerStyle}>
            <p className='text-center'>Advanced Web App Development. @2026.</p>
        </footer>
    </>);
}

// export this component to the entire app, can be re-used or hooked into other components
export default Footer;