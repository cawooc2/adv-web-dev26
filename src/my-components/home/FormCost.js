function FormCost(props) {

    const serviceFee = props.sharedPropWarranty || props.sharedPropCustomerType === 'business' ? 0 : 85;

    return(<>
        <h2>Cost</h2>
        <div className='row mt-2 ms-3'>
            <label className='col-12 col-md-12 col-lg-4'>Bond ($)</label>
            <input className='col-12 col-md-12 col-lg-7' type='number' 
                value={props.sharedPropBond} readOnly />
        </div>
        <div className='row mt-1 ms-3'>
            <label className='col-12 col-md-12 col-lg-4'>Service Fee ($)</label>
            <input className='col-12 col-md-12 col-lg-7' type='number' 
                value={serviceFee} readOnly />
        </div>
        <div className='row mt-1 ms-3'>
            <label className='col-12 col-md-12 col-lg-4'>Total ($)</label>
            <input className='col-12 col-md-12 col-lg-7' type='number' 
                value={props.sharedPropBond + serviceFee} readOnly />
        </div>
        <div className='row mt-1 ms-3'>
            <label className='col-12 col-md-12 col-lg-4'>GST ($)</label>
            <input className='col-12 col-md-12 col-lg-7' type='number' 
                value={((props.sharedPropBond + serviceFee) * 0.15).toFixed(2)} readOnly />
        </div>
        <div className='row mt-1 ms-3'>
            <label className='col-12 col-md-12 col-lg-4'>Total (+GST) ($)</label>
            <input className='col-12 col-md-12 col-lg-7' type='number' 
                value={((props.sharedPropBond + serviceFee) * 1.15).toFixed(2)} readOnly />
        </div>
    </>);    
}

export default FormCost;