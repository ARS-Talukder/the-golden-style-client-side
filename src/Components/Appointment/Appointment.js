import React from 'react';
import BackgroundWithTopic from '../Shared/BackgroundWithTopic';
import { DayPicker } from 'react-day-picker';
import 'react-day-picker/dist/style.css';
import { useState } from 'react';
import { format } from 'date-fns';
import Loading from '../Shared/Loading';
import Slide from 'react-reveal/Slide';
import AppointmentToBarber from './AppointmentToBarber';
import Footer from '../Shared/Footer';
import '../Dashboard/Dashboard.css';
import { useGetBarbersQuery } from '../../features/home/appointmentApi';

const Appointment = () => {
    const [selectDate, setDate] = useState();

    const { data, isLoading, isSuccess, isError, error } = useGetBarbersQuery();
    const barbers = data;
    let content;
    if (isLoading) {
        return <Loading></Loading>
    }
    if (isError) {
        return <p className='text-red-500 font-bold text-center'>{error.status}</p>
    }
    if (isSuccess) {
        content = barbers.map(barber => <AppointmentToBarber key={barber._id} selectDate={selectDate} barber={barber}></AppointmentToBarber>)
    }


    let footer = <p className='text-blue-800 text-center fw-bold border-4 border-red-500'>Please pick a date</p>;
    if (selectDate) {
        footer = <p className='my-2 text-center'>You picked <span className='text-xl text-blue-800 fw-bold ml-2'>{format(selectDate, 'PP')}</span></p>;
    }


    return (
        <div>
            {/* ----------------1st Section------------ */}
            <BackgroundWithTopic>
                <h1 className='font-light text-white my-0'>Take Appointment</h1>
                <p className='font-bold text-center text-orange-500'>Please Select Your Favorite Barber First</p>
            </BackgroundWithTopic>

            {/* ----------------Day Picker Section------------ */}
            <section className='my-2'>
                <div className='flex justify-center'>
                    <DayPicker
                        className='dashboard-date-div'

                        mode="single"
                        selected={selectDate}
                        onSelect={setDate}
                        footer={footer}
                    />
                </div>

            </section>

            {/* ----------------3rd Section------------ */}
            <section className='my-2 p-4'>
                <h3 className='text-center'>Select Your Favorite Barber</h3>
                <div className="divider bg-red-400 w-24 h-0.5 mt-0 mx-auto rounded-lg mb-16"></div>

                <Slide left>
                    <div className='grid lg:grid-cols-4 gap-8 px-4'>

                        {
                            content
                        }

                    </div>
                </Slide>

            </section>

            {/* ------------Footer Section-------------- */}
            <Footer></Footer>


        </div>
    );
};

export default Appointment;