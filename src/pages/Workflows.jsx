import React from 'react';
import PaginatedList from '../features/PaginatedList';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Sidebar from '../components/Sidebar';
import DisplayList from '../components/DisplayList';
import Breadcrumb from '../components/Breadcrumb';




const MainContent = () => {
  
  return (
    <main className="flex-grow p-4 mx-6">
      <DisplayList/>
    </main>
  );
};

const Workflows = () => {
  return (
    <div className="flex h-screen bg-appbackground">
      <Sidebar />
      <div className="flex flex-col flex-grow ">
        <Header />
        <MainContent/>
        <Footer />
      </div>
    </div>
  );
};

export default Workflows;
