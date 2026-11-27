// import all dependencies, other components
import { useState } from 'react';

// function component
function FormCourtesyPhone( { passDataToParent }) {

    let courtesyList = [
        {id: 0, type: 'none', name: 'None', bond: 0},
        {id: 1, type: 'phone', name: 'iPhone', bond: 275},
        {id: 2, type: 'phone', name: 'Samsung Galaxy', bond: 100},
        {id: 3, type: 'phone', name: 'Nokia', bond: 100},
        {id: 4, type: 'charger', name: 'iPhone Charger', bond: 30},
        {id: 5, type: 'charger', name: 'Samsung Charger', bond: 30},
        {id: 6, type: 'charger', name: 'Nokia Charger', bond: 30},
    ];

    const [phoneBorrow, setPhoneBorrow] = useState(0);
    const [chargerBorrow, setChargerBorrow] = useState(0);

    let addPhone = (selectedOption) => {
        selectedOption === 'none' ? setPhoneBorrow(0) : setPhoneBorrow(Number(selectedOption));
        let updateId = 0;
        selectedOption === 'none' ? (updateId = 0) : (updateId = Number(selectedOption))
        let updateBond = courtesyList.filter(item => {return item.id === updateId})[0].bond
            + courtesyList.filter(item => {return item.id === chargerBorrow})[0].bond;
        passDataToParent(updateBond);
    }
    let addCharger = (selectedOption) => {
        selectedOption === 'none' ? setChargerBorrow(0) : setChargerBorrow(Number(selectedOption));

        let updateId = 0;
        selectedOption === 'none' ? (updateId = 0) : (updateId = Number(selectedOption))
        let updateBond = courtesyList.filter(item => {return item.id === phoneBorrow})[0].bond
            + courtesyList.filter(item => {return item.id === updateId})[0].bond
        
            passDataToParent(updateBond);
    }
    // component ui: html rendering
    return(<>
        <h2>Courtesy Phone</h2>
        {/* phone item types */}
        <h4 className='ms-4 mt-2'>Choose a Phone</h4>
        <div className='row mt-2 ms-3'>
            <label className='col-12 col-md-12 col-lg-4'>Item Type </label>
            <select className='col-12 col-md-12 col-lg-7'
                onChange={(selected) => addPhone(selected.target.value)}>
                <option value='none' selected>None</option>
                <option value='1'>iPhone</option>
                <option value='2'>Samsung Galaxy</option>
                <option value='3'>Nokia</option>
            </select>
        </div>
        {/* charger item types */}
        <h4 className='ms-4 mt-2'>Choose a Charger</h4>
        <div className='row mt-2 ms-3'>
            <label className='col-12 col-md-12 col-lg-4'>Item Type </label>
            <select className='col-12 col-md-12 col-lg-7'
                onChange={(selected) => addCharger(selected.target.value)}>
                <option value='none' selected>None</option>
                <option value='4'>iPhone Charger</option>
                <option value='5'>Samsung Charger</option>
                <option value='6'>Nokia Charger</option>
            </select>
        </div>
        {/* table of added courtesy items */}
        <h4 className='ms-4 mt-2'>Borrow Items</h4>
        <div className='row mt-2 ms-3 me-3 bg-white'>
            <table class='table table-bordered'>
                <tr>
                    <td>Item</td>
                    <td>Cost</td>
                </tr>

                {/* display al items in the state in the table */}
                {phoneBorrow === 0 ? (null) : (
                    <tr>
                        <td>{courtesyList.filter(item => {return item.id === phoneBorrow})[0].name}</td>
                        <td>{courtesyList.filter (item => {return item.id === phoneBorrow})[0].bond}</td>
                    </tr>) }
                
                {chargerBorrow === 0 ? (null) : (
                    <tr>
                        <td>{courtesyList.filter(item => {return item.id === chargerBorrow})[0].name}</td>
                        <td>{courtesyList.filter (item => {return item.id === chargerBorrow})[0].bond}</td>
                    </tr>) }
            </table>
        </div>
    </>);
}

// export this component to the entire app, can be re-used or hooked into other components
export default FormCourtesyPhone;