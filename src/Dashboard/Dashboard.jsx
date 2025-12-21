import React from 'react';
import Aside from '../Component/Aside';
import { Outlet } from 'react-router-dom';

const Dashboard = () => {
  return (
    <div className="flex">
      <Aside />
      <div className='md:ml-[300px] ml-4'> <Outlet></Outlet></div>
    </div>
  );
};

export default Dashboard;
