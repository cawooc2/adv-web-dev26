// import all dependencies, other components
import FormCustomerDetail from "./home/FormCustomerDetail";
import FormRepairDetail from "./home/FormRepairDetail";
import FormCourtesyPhone from "./home/FormCourtesyPhone";
import FormCost from "./home/FormCost";
import FormButtons from "./home/FormButtons";

import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { supabase } from './supabaseClient'

// function component
function Home() {

    const updateSharedState = (value) => setsharedBond(value);
    const [sharedBond, setsharedBond] = useState(0);

    const updateWarranty = (value) => {setsharedWarranty(value);};
    const [sharedWarranty, setsharedWarranty] = useState(false);

    const updateCustomerType = (value) => setSharedCustomerType(value);
    const [sharedCustomerType, setSharedCustomerType] = useState('customer');

    const navigate = useNavigate();
    const onSubmit = async (event) => {
        event.preventDefault();
        const formData = new FormData(event.target);

        const bookingData = {
            customertype: sharedCustomerType,
            title: formData.get('title'),
            first_name: formData.get('first_name'),
            last_name: formData.get('last_name'),
            street: formData.get('street'),
            suburb: formData.get('suburb'),
            city: formData.get('city'),
            post_code: formData.get('post_code'),
            phone: formData.get('phone'),
            email: formData.get('email'),
            purchase_date: formData.get('purchase_date'),
            repair_date: formData.get('repair_date'),
            warranty: sharedWarranty,
            imei: formData.get('imei'),
            make: formData.get('make'),
            model_number: formData.get('model_number'),
            fault_category: formData.get('fault_category'),
            description: formData.get('description'),
            bond: sharedBond,
            service: (sharedWarranty || sharedCustomerType === 'business') ? 0 : 85,
        };

    const { error } = await supabase.from('bookings').insert([bookingData]);
    if (error) {
        alert('ERROR: ' + error.message);
        return;
    }
    navigate('/bookings');
};

    // component ui: html rendering
    return(<>
        <div className='container-fluid'>
            <form className='row' style={{minHeight: '60vh'}} onSubmit ={onSubmit} >
                {/* customer details */}
                <div className='col-12 col-lg-4 p-4 m-0'
                    style={{minHeight:'30vh', backgroundColor: '#fcf3cf'}}>  
                        <FormCustomerDetail passDataToParent={updateCustomerType} />
                </div>

                {/* repair details */}
                <div className='col-12 col-lg-4 p-4 m-0'
                    style={{minHeight: '30vh', backgroundColor: '#d5f5e3'}}> 
                        <FormRepairDetail passDataToParent={updateWarranty} />
                </div>

                {/* courtesy phone and cost */}
                <div className='col-12 col-lg-4 p-0 m-0'>
                    {/* courtesy phone */}
                    <div className='p-4'
                        style={{minHeight: '30vh', backgroundColor: '#2874a6'}}> 
                            <FormCourtesyPhone passDataToParent={updateSharedState} />
                    </div>
                    {/* cost */}
                    <div className='p-4' style={{minHeight: '20vh', backgroundColor: '#edbb99'}}> 
                        <FormCost sharedPropBond={sharedBond} sharedPropWarranty={sharedWarranty} sharedPropCustomerType={sharedCustomerType}/>
                    </div>
                </div>

                {/* button area */}
                <div className='p-4 text-center' style={{minHeight: '10vh', backgroundColor: '#edbb99'}}> <FormButtons />
                </div>
            </form>
        </div>
    </>);

}

// export this component to the entire app, can be re-used or hooked into other components
export default Home;