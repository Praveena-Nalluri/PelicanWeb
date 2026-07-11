import React,{useState,useEffect} from 'react';
import PaginatedList from '../features/PaginatedList';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Sidebar from '../components/Sidebar';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRotateRight } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from 'react-router-dom';

const MainContent = () => {
  const navigate =useNavigate();
  const[refresh,setRefresh]=useState(true);
  
  const handleRefresh = ()=>{
   setRefresh(!refresh);
  };


  return (
    <main className=" flex-grow p-2 mx-6">
      <div className='flex justify-between'>
        <h2 className="text-2xl font-thin">Welcome James Gordon ! </h2>
        <button onClick={handleRefresh} className=" bg-buttonPrimary p-1 rounded-lg mx-2 text-textOnPrimaryWhite ">
        <FontAwesomeIcon icon={faArrowRotateRight} />
          <span className='ml-1'> Refresh</span>
        </button>
      </div>
      
      <PaginatedList refresh={refresh}/>
    </main>
  );
};

const Homepage = () => {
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

export default Homepage;
