// 
import { AddressAutofill } from '@mapbox/search-js-react';

// function component
function FormCustomerDetail( { passDataToParent} ) {

    // component ui: html rendering
    return(<>
        <h2>Customer Details</h2>
        {/* customer type */}
        <div className='row'>
            <fieldset className='border border-primary col-12 col-lg-11 ms-2 me-4'>
                <legend className='col-11 float-none w-auto'>Customer Type* </legend>
                <div>
                    <label className='col-12 col-md-12 col-lg-4'>Customer</label>
                    <input type='radio' name='customer-type' value='customer' defaultChecked 
                    onChange={(e) => passDataToParent(e.target.value)} />
                </div>
                <div>
                    <label className='col-12 col-md-12 col-lg-4'>Business</label>
                    <input type='radio' name='customer-type' value='business' 
                    onChange={(e) => passDataToParent(e.target.value)} />
                </div>
                <div><br></br></div>
            </fieldset>
        </div>

        {/* details */}
        <br></br>
        <div className='row mt-2'>
            <label className='col-12 col-md-12 col-lg-4'>Title*</label>
            <select name='title' className='col-12 col-md-12 col-lg-7'>
                <option value='Mr'>Mr</option>
                <option value='Mrs'>Mrs</option>
                <option value='Ms'>Ms</option>
                <option value='Miss'>Miss</option>
                <option value='Dr'>Dr</option>
            </select>
        </div>
        <div className='row mt-1'>
            <label className='col-12 col-md-12 col-lg-4'>First Name*</label>
            <input name='first_name' className='col-12 col-md-12 col-lg-7' type='text' 
            pattern='[A-Za-z\s\-]+' title='Only letters, spaces, hyphens, and en-dashes are allowed'
            onInput={(e) => e.target.value = e.target.value.replace(/[^A-Za-z\s-]/g, '')} required />
        </div>
        <div className='row mt-1'>
            <label className='col-12 col-md-12 col-lg-4'>Last Name*</label>
            <input name='last_name' className='col-12 col-md-12 col-lg-7' type='text' 
            pattern='[A-Za-z\s\-]+' title='Only letters, spaces, hyphens, and en-dashes are allowed'
            onInput={(e) => e.target.value = e.target.value.replace(/[^A-Za-z\s-]/g, '')} required />
        </div>    
        <div className='row mt-1'>
            <label className='col-12 col-md-12 col-lg-4'>Street*</label>
            <div className='col-12 col-md-12 col-lg-7 p-0'>
                <AddressAutofill accessToken={process.env.REACT_APP_MAPBOX_TOKEN}>
                    <input name='street' className='w-100' type='text' autoComplete='address-line1' required />
                </AddressAutofill>
            </div>
        </div>
        <div className='row mt-1'>
            <label className='col-12 col-md-12 col-lg-4'>Suburb</label>
            <input name='suburb' className='col-12 col-md-12 col-lg-7' type='text' autoComplete='address-level3'/>
        </div>
        <div className='row mt-1'>
            <label className='col-12 col-md-12 col-lg-4'>City*</label>
            <input name='city' className='col-12 col-md-12 col-lg-7' type='text' autoComplete='address-level2' required/>
        </div>
        <div className='row mt-1'>
            <label className='col-12 col-md-12 col-lg-4'>Post Code</label>
            <input name='post_code' className='col-12 col-md-12 col-lg-7' type='number' autoComplete='postal-code'
            inputMode='numeric' pattern='[0-9]{4}' maxLength={4} title='Postcode must contain 4 digits'
            onChange={(e) => {e.target.value = e.target.value.replace(/\D/g, '').slice(0, 4);
            }}/>
        </div>
        <div className='row mt-1'>
            <label className='col-12 col-md-12 col-lg-4'>Phone Number*</label>
            <input name='phone' className='col-12 col-md-12 col-lg-7' type='tel' 
            inputMode='tel' pattern='[0-9\s()\-+]+' title='Only numbers, (), spaces, + and - symbols are allowed.'
            onChange={(e) => {
                e.target.value = e.target.value.replace(/[^0-9\s()\-+]/g, '');
            }}required/>
        </div>
        <div className='row mt-1'>
            <label className='col-12 col-md-12 col-lg-4'>Email*</label>
            <input name='email' className='col-12 col-md-12 col-lg-7' type='text' required/>
        </div>
    </>);
}

// export this component to the entire app, can be re-used or hooked into other components
export default FormCustomerDetail;