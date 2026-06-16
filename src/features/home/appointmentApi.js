import { apiSlice } from "../api/apiSlice";

const appointmentApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getBarbers: builder.query({
            query: () => ({
                url: "/barbers"
            })
        }),
    })
})

export const { useGetBarbersQuery } = appointmentApi;