import { apiSlice } from "../api/apiSlice";

const serviceApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getServices: builder.query({
            query: () => ({
                url: "/services"
            })
        }),
    })
})

export const { useGetServicesQuery } = serviceApi