// import all dependencies, other components
import { useState } from 'react';

// function component
function FormRepairDetail({ passDataToParent }) {

    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 1);

    const toLocalISO = (d) => {
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    const isOverTwoYears = (value) => {
        if (!value) return false;
        const cutoff = new Date();
        cutoff.setHours(0, 0, 0, 0);
        cutoff.setMonth(cutoff.getMonth() - 24);
        return new Date(value + 'T00:00:00') < cutoff;
    }

    const handlePurchaseDateChange = (e) => {
        const value = e.target.value;
        setPurchaseDate(value);
        setWarrantyDisabled(isOverTwoYears(value));
        if (isOverTwoYears(value)) setWarranty(false);};

    const [purchaseDate, setPurchaseDate] = useState("");
    const [warranty, setWarranty] = useState(false);
    const [warrantyDisabled, setWarrantyDisabled] = useState(false);

    const updateWarranty = (value) => {
        passDataToParent(value);
    }
    // component ui: html rendering
    return(<>
        <h2>Repair Details</h2>
        <div class='row mt-1'>
            <label class='col-12 col-md-12 col-lg-4'>Purchase Date*</label>
            <input name='purchase_date' class='col-12 col-md-12 col-lg-7' type='date' 
            max={toLocalISO(today)} value={purchaseDate} onChange={handlePurchaseDateChange} required />
        </div>
        <div class='row mt-1'>
            <label class='col-12 col-md-12 col-lg-4'>Repair Date*</label>
            <input name='repair_date' class='col-12 col-md-12 col-lg-7' type='date'
            min={toLocalISO(tomorrow)} required />
        </div>
        {/* under warranty */}
        <div class='row'>
            <fieldset class='border border-primary col-12 col-lg-11 ms-1 me-4 mb-3'>
                <legend class='col-11 float-none w-auto'>Under Warranty</legend>
                <div>
                    <label class='col-12 col-md-12 col-lg-4'>Warranty</label>
                    <input type='checkbox' id='warrant'checked={warranty} disabled={warrantyDisabled} onChange={(event) => { setWarranty(event.target.checked); updateWarranty(event.target.checked); }} />
                    <div><br></br></div>
                </div>
            </fieldset>
        </div>
        {/* other details */}
        <div class='row mt-1'>
            <label class='col-12 col-md-12 col-lg-4'>IMEI*</label>
            <input name='imei' class='col-12 col-md-12 col-lg-7' type='number' id='imei' 
            inputMode='numeric' pattern='[0-9]{15}' title='IMEI must contain 15 digits.'
            onChange={(e) => { e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(0, 15); }} required />
        </div>
        <div class='row mt-2'>
            <label class='col-12 col-md-12 col-lg-4'>Make*</label>
            <select name='make' class='col-12 col-md-12 col-lg-7'>
                <option value='apple' selected>Apple</option>
                <option value='lg'>LG</option>
                <option value='motorola'>Motorola</option>
                <option value='nokia'>Nokia</option>
                <option value='samsung'>Samsung</option>
                <option value='sony'>Sony</option>
                <option value='other'>Other</option>
            </select>
        </div>
        <div class='row mt-1'>
            <label class='col-12 col-md-12 col-lg-4'>Model Number</label>
            <input name='model_number' class='col-12 col-md-12 col-lg-7' type='number' id='model' required />
        </div>
        <div class='row mt-2'>
            <label class='col-12 col-md-12 col-lg-4'>Fault Category*</label>
            <select name='fault_category'class='col-12 col-md-12 col-lg-7'>
                <option value='battery' selected>Battery</option>
                <option value='charging'>Charging</option>
                <option value='screen'>Screen</option>
                <option value='sd-storage'>SD Storage</option>
                <option value='software'>Software</option>
                <option value='other'>Other</option>
            </select>
        </div>
        <div class='row mt-1'>
            <label class='col-12 col-md-12 col-lg-4'>Description*</label>
            <textarea class='col-12 col-md-12 col-lg-7' id='description' name='description' rows='5'
                required></textarea>
        </div>
    </>);
}

// export this component to the entire app, can be re-used or hooked into other components
export default FormRepairDetail;