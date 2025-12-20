import React from 'react';
import { Outlet } from 'react-router';
import Aside from '../Component/Aside';

const Dashboard = () => {
    return (
        <div>
            <Aside></Aside>
            <Outlet></Outlet>
        </div>
    );
};

export default Dashboard;