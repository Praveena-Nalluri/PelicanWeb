import React,{useState,useEffect} from 'react';
import PaginatedList from '../features/PaginatedList';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Sidebar from '../components/Sidebar';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRotateRight } from '@fortawesome/free-solid-svg-icons';
// import ExpandLists from '../features/ExpandLists';
import FlowsListN from '../features/FlowlistN';


const MainContent = () => {
 




  return (
    <main className="flex-grow p-2 mx-6">
      {/* <div className='flex justify-between'>
        <h2 className="text-2xl font-thin">Welcome James Gordon ! </h2>
        <button className="flex items-center bg-blue-400 p-1 mx-2 rounded-full">
        <FontAwesomeIcon icon={faArrowRotateRight} />
          <span>Refresh</span>
        </button>
      </div> */}
      
      {/* <ExpandLists/> */}
      {/* <Breadcrumb items={breadcrumbItems}/> */}
      <FlowsListN />
    </main>
  );
};

const Detail = () => {
  return (
    <div className="flex h-screen bg-appbackground">
      <Sidebar />
      <div className="flex flex-col flex-grow ">
        <Header />
        <MainContent />
        <Footer />
      </div>
    </div>
  );
};

export default Detail;
