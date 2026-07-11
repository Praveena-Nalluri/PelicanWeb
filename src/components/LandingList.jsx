import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck, faTimes } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Spinner from './Spinner';
import { baseURL } from '../../config';

const LandingList = ({ name, location, created, defects,refresh }) => {

  const [status, setStatus] = useState(false);
  const [loading, setLoading] = useState(true);
  const [statusTextColorClass, setstatusTextColorClass] = useState('text-yellow-700');
  const [statusBgColorClass, setstatusBgColorClass] = useState('bg-yellow-100');
  const [statusIcon, setStatusIcon] = useState(faCheck);
  const [workflows, setWorkflows] = useState(0);//check for default
  const extractedName = name.substring(0, 36).concat('...');

  const navigate = useNavigate();
  const handleWorkflowClick = () => {//check for navigation as api changed
    if (status === 'Running')
      navigate(`/workflows/${name}`);
    
  };

  useEffect(() => {
    console.log('started render');
    const fetchStatus = async () => {
      try {
        const response = await axios.get(`${baseURL}/LogicAppWorkflow/IsStandardAppRunning?logicAppName=${name}`);
        const fetchedStatus = response.data;
        console.log(fetchedStatus);

        if (fetchedStatus) {
          setstatusTextColorClass('text-statusGreen');
          setstatusBgColorClass('bg-bgstatusGreen');
          fetchWorkflowCount();
        } else {
          setstatusTextColorClass('text-statusRed');
          setstatusBgColorClass('bg-bgstatusRed');
          setStatusIcon(faTimes);
          setWorkflows(0);
        }

        setStatus(fetchedStatus);
        setLoading(false);
      } catch (error) {
        console.error(`Error fetching status of ${name}: `, error);
        setLoading(false);
      }
    };
    const fetchWorkflowCount = async () => {
      try {
        const response = await axios.get(`${baseURL}/LogicAppWorkflow/GetWorkflowsCount?logicAppName=${name}`);
        setWorkflows(response.data);
        console.log(workflows);

        setLoading(false);
      } catch (error) {
        setWorkflows(error.message);
        console.error(`Error fetching count of wokflow ${name}: `, error);
        setLoading(false);
      }
    };

    fetchStatus();
    
  }, []);


  return (
    <div className="flex flex-row bg-textOnPrimaryWhite text-textSecondary justify-between my-2 border rounded-lg py-2 px-1 text-textPrimary">
      {status ? (
        <div className='w-1/5 font-semibold' title={`${name} is Running`} ><Link to={`/workflows/${name}`}>{extractedName}</Link></div>
      ) : (
        <div className='w-1/5 font-semibold cursor-not-allowed' title={`${name} is STOPPED`}>{extractedName}</div>
      )}

      <div >Location : {location}</div>
      <div>Created : 09/20/2023</div>
      <div onClick={handleWorkflowClick} className='w-[150px]'>
        {status ? (<Link to={`/workflows/${name}`}><span className='cursor-pointer'>Workflows : {workflows}</span></Link>):(<span className='cursor-not-allowed'>Workflows : {workflows}</span>)}
      </div>
      <div>Defects : Not Found</div>
      <div className={`ml-4 rounded-full px-4 ${statusTextColorClass} ${statusBgColorClass} w-1/7`}>
        {loading ?
          (
            <Spinner />
          ) :

          <span className={`rounded-full px-4 ${statusTextColorClass} ${statusBgColorClass}`}>
            <FontAwesomeIcon icon={statusIcon} /> {status ? 'Running' : 'Stopped'}
          </span>
        }
      </div>
    </div>

  );
};

export default LandingList;
