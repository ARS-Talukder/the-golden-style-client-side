import React, { useState } from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';
import auth from '../../../firebase.init';
import { useDispatch } from 'react-redux';
import { formLevelChange, setPersonalDetails } from '../../../features/appointment/appointmentSlice';
import Loading from '../../Shared/Loading';

const PersonalDetails = () => {
    const [phone, setPhone] = useState('');

    const [user, loading, error] = useAuthState(auth);

    const dispatch = useDispatch();

    if (loading) {
        return <Loading></Loading>
    }

    const handlePhone = (event) => {
        setPhone(event.target.value);
    }

    const handlePersonalDetails = () => {
        const data = { form_level: "2", name: user.displayName, phone: phone, email: user.email }
        dispatch(setPersonalDetails(data));

    }
    return (
        <div>
            <label className="label label-text font-bold text-gray-400"><small>Your Name</small></label>
            <input type="text" value={user.displayName} className="input input-bordered input-accent w-full font-bold" readOnly />

            <label className="label label-text font-bold text-gray-400"><small>Phone</small></label>
            <input type="number" name='phone' placeholder="016********" className="input input-bordered input-accent w-full" onChange={handlePhone} />

            <label className="label label-text font-bold text-gray-400"><small>Email</small></label>
            <input type="text" value={user.email} className="input input-bordered input-accent w-full font-bold" readOnly />

            <button className='next_button' onClick={handlePersonalDetails}>Next</button>
        </div>
    );
};

export default PersonalDetails;