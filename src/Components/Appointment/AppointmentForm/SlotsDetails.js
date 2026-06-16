import { format } from 'date-fns';
import React, { useEffect, useState } from 'react';
import { useQuery } from 'react-query';
import { useLocation } from 'react-router-dom';

const SlotsDetails = () => {
    // const [barber, setBarber] = useState({});
    // const id = 12;

    // const { data: availableAppointments, isLoading: availableLoading } = useQuery('available', () => fetch(`http://localhost:5000/available?date=${formatDate}`).then(res => res.json()));

    // useEffect(() => {
    //     fetch(`http://localhost:5000/barber/${id}`)
    //         .then(res => res.json())
    //         .then(data => setBarber(data))
    // }, [])

    // const appointedBarber = availableAppointments?.find(available => available.barber_name === barber.barber_name);

    // const location = useLocation();
    // const date = location.state.date;
    // const formatDate = format(date, 'PP')
    return (
        <div>
            {/* <label className="label label-text font-bold text-gray-400"><small>Barber Name</small></label>
            <input type="text" value={`Appointment to ${barber.barber_name}`} className="input input-bordered input-accent w-full font-bold" disabled />

            <label className="label label-text font-bold text-gray-400"><small>Date</small></label>
            <input type="text" name='appointment_date' value={formatDate} className="input input-bordered input-accent w-full font-bold" disabled />

            <label className="label label-text font-bold text-gray-400"><small>Slots</small></label>
            <select defaultValue={'Default'} name='appointment_slot' className="input input-bordered input-accent w-full font-bold">
                <option value="Default" disabled>Choose Your Slot</option>
                {
                    appointedBarber?.slots?.map((slot, index) => <option key={index} value={slot}>{slot}</option>)
                }


            </select> */}
            <h2>Slots</h2>

        </div>
    );
};

export default SlotsDetails;