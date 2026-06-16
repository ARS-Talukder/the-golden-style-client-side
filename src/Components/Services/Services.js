import React from 'react';
import BackgroundWithTopic from '../Shared/BackgroundWithTopic';
import Loading from '../Shared/Loading';
import Service from './Service';
import ContactSection from '../Shared/ContactSection';
import Footer from '../Shared/Footer';
import { useGetServicesQuery } from '../../features/home/serviceApi';

const Services = () => {
    const { data, isLoading, isSuccess, isError, error } = useGetServicesQuery();
    const services = data;
    let content;
    if (isLoading) {
        return <Loading></Loading>
    }
    if (isError) {
        return <p className='text-red-500 font-bold text-center'>{error.status}</p>
    }
    if (isSuccess) {
        content = services.map(service => <Service key={service._id} service={service}></Service>)
    }
    

    return (
        <div>
            {/* ----------------1st Section------------ */}
            <BackgroundWithTopic>
                <h1 className='font-light text-white my-0'>Services</h1>
                <p className='font-bold text-center text-orange-500'>What We Serve</p>
            </BackgroundWithTopic>

            {/* ------------2nd Section--------------- */}
            <section>
                <div className='bg-gray-100'>
                    {
                        content
                    }
                </div>
            </section>

            {/* -------------------------Contact Section---------------------- */}
            <ContactSection></ContactSection>

            {/* -----------------------Footer Section------------------------- */}
            <Footer></Footer>

        </div>
    );
};

export default Services;