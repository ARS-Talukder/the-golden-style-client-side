import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    id: '',
    date: '',
    clientName: '',
    appointmentId: '',
    phone: '',
    email: '',
    appointment_service: '',
    appointment_slot: '',
    service_price: '',
    payment: '',
    appointment_barber: '',
    form_level: '',
}

export const appointmentSlice = createSlice({
    name: 'appointment',
    initialState,
    reducers: {
        selectBarber: (state, action) => {
            state.date = action.payload.date;
            state.id = action.payload._id;
            state.appointment_barber = action.payload.barber_name;
            state.form_level = action.payload.form_level
        },
        setPersonalDetails: (state, action) => {
            state.form_level = action.payload.form_level;
            state.clientName = action.payload.name;
            state.email = action.payload.email;
            state.phone = action.payload.phone;

        },
        setService: (state, action) => {
            state.form_level = action.payload.form_level;
            state.appointment_service = action.payload.selectedService;
            state.service_price = action.payload.service_price;
        }
    }
})

export const { selectBarber, setPersonalDetails, setService } = appointmentSlice.actions;
export default appointmentSlice.reducer;