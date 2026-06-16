import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../Sign/Login.css'
import { useDispatch } from 'react-redux';
import { selectBarber } from '../../features/appointment/appointmentSlice';
import { format } from 'date-fns';

const AppointmentToBarber = ({ barber, selectDate }) => {
    const { _id, barber_name, barber_img, barber_email, barber_WhatsApp } = barber;
    const dispatch = useDispatch();
    const navigate = useNavigate();

    let date;
    selectDate !== undefined && (date = format(selectDate, 'PP'));

    const handleAppointmentForm = () => {
        const data = { _id, barber_name, date, form_level: '1' }
        dispatch(selectBarber(data));
        navigate(`/appointmentform/${_id}`);
    }
    return (
        <div className='bg-gray-100 px-2 py-4 rounded-xl'>
            <div className="avatar flex justify-center items-center my-2">
                <div className="w-36 rounded-full">
                    <img src={barber_img} alt="Barber_img" />
                </div>
            </div>

            <div>
                <h5 className='text-center font-bold'>{barber_name}</h5>
                <p className='text-center mb-0'><span className='font-bold'>WhatsApp:</span> {barber_WhatsApp}</p>
                <p className='text-center'><span className='font-bold'>Email:</span> {barber_email}</p>
                <div className='flex justify-center'>
                    <button disabled={selectDate === undefined} onClick={handleAppointmentForm} className={selectDate === undefined ? 'w-3/4 h-12 rounded-xl bg-gray-400 border-0 text-white' : 'w-3/4 h-12 rounded-xl bg-red-400 border-0 text-black submit-button'}>{selectDate === undefined ? 'You Must Pick a Date' : 'Take Appointment'}</button>
                </div>

            </div>
        </div>
    );
};

export default AppointmentToBarber;