import React from 'react';
import '../../Home/WhyUs/WhyUs.css';
import '../Form.css';
import PersonalDetails from './PersonalDetails';
import ServiceDetails from './ServiceDetails';
import SlotsDetails from './SlotsDetails';
import { useSelector } from 'react-redux';
const AppointmentForm = () => {
    const handleBookNow = event => {
        event.preventDefault();
    }

    const state = useSelector(state => state);
    const form_level = state.appointment.form_level;

    let content;
    // console.log(form_level);
    switch (form_level) {
        case '1':
            content = <PersonalDetails></PersonalDetails>
            break
        case '2':
            content = <ServiceDetails></ServiceDetails>
            break
        case '3':
            content = <SlotsDetails></SlotsDetails>
            break
        default: content = <PersonalDetails></PersonalDetails>
    }
    return (
        <div className='why-main-div flex justify-center py-8 h-screen'>
            <div className='w-1/3'>
                <section className='flex justify-center'>
                    <ul className="w-full steps px-0">
                        <li data-content={form_level === '1' ? "1" : "✓"} className={form_level === '1' ? "step text-gray-300 font-bold" : "step step-accent text-gray-300 font-bold"}>Personal Details</li>
                        <li data-content={form_level === '3' ? "✓" : "2"} className={form_level === '3' ? "step step-accent text-gray-300 font-bold" : "step text-gray-300 font-bold"}>Service</li>
                        <li data-content={form_level === 'done' ? "✓" : "3"} className={form_level === 'done' ? "step step-accent text-gray-300 font-bold" : "step text-gray-300 font-bold"}>Slots</li>
                    </ul>


                </section>
                <section className='flex justify-center h-fit'>
                    <div className='w-3/4 my-4 pt-8 pb-16 px-4 bg-white appointment_form_container'>
                        <div>
                            <p className='font-bold text-center text-gray-600 border border-2 rounded-lg'>{form_level === '1' ? "PERSONAL DETAILS" : (form_level === '2' ? "SERVICE DETAILS" : "SLOTS DETAILS")}</p>

                            <form action="" onSubmit={handleBookNow}>
                                {content}
                                {/* <PersonalDetails></PersonalDetails> */}
                                {/* <ServiceDetails></ServiceDetails> */}
                                {/* <SlotsDetails></SlotsDetails> */}
                            </form>
                        </div>

                    </div>
                </section>
            </div>

        </div>
    );
};

export default AppointmentForm;