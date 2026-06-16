import React, { useState } from 'react';
import { useQuery } from 'react-query';
import Loading from '../../Shared/Loading';
import { useDispatch } from 'react-redux';
import { setService } from '../../../features/appointment/appointmentSlice';

const ServiceDetails = () => {
    const { data: services, isLoading: servicesLoading } = useQuery('allServices', () => fetch('http://localhost:5000/services').then(res => res.json()));

    const [selectedService, setSelectedService] = useState('')

    const dispatch = useDispatch();

    const { data: service, isLoading: serviceLoading } = useQuery(['service', selectedService], () => fetch(`http://localhost:5000/service?name=${selectedService}`).then(res => res.json()));

    if (servicesLoading || serviceLoading) {
        <Loading></Loading>
    }
    const handleServiceSelection = (event) => {
        if (event.target.value === 'Default') {
            return
        }
        else {
            setSelectedService(event.target.value);
        }
    }
    const handleSetService = () => {
        const data = { form_level: '3', selectedService, service_price: service.service_amount }
        dispatch(setService(data))
    }
    return (
        <div>
            <label className="label label-text font-bold text-gray-400"><small>Services</small></label>
            <select defaultValue={'Default'} onChange={handleServiceSelection} name='appointment_service' className="input input-bordered input-accent w-full" required>
                <option value="Default" disabled>Select Service</option>
                {
                    services?.map(service => <option key={service._id} value={service.service_name} >{service.service_name}</option>)
                }


            </select>

            <label className="label label-text font-bold text-gray-400"><small>Price</small></label>
            <input type="text" name='price' value={service ? `${service.service_amount} $` : 'Service Price'} className="input input-bordered input-accent w-full font-bold" disabled />

            <button className='next_button' onClick={() => dispatch(handleSetService)}>Next</button>
        </div>
    );
};

export default ServiceDetails;