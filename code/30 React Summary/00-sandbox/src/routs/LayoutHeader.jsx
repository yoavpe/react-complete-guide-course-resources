import React from 'react';
import PageHeader from '../components/sticky-notes/page-header/PageHeader';
import { Outlet } from 'react-router-dom';



const LayoutHeader = ({props}) => {
    return (
        <>
            <PageHeader {...props}/>
            <Outlet />
        </>
    );
}

export default LayoutHeader;