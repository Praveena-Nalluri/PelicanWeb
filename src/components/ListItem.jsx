import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck, faTimes, faCircleExclamation } from '@fortawesome/free-solid-svg-icons';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Popup from './Popup';
import Spinner from './Spinner';
import { baseURL } from '../../config';
import TestCoveragePopup from './TestCoveragePopup';
import TriggerPopup from './TriggerPopup';
import { Modal, Box, Button, Typography } from '@mui/material';

const ListItem = ({ 
  name, 
  status, 
  location, 
  state, 
  checkedValues, 
  setCheckedValues, 
  logicAppName,
  searchText 
}) => {
  const [lastrunStatus, setlastrunStatus] = useState('unable to fetch');
  const [statusTextColorClass, setstatusTextColorClass] = useState('text-statusYellow');
  const [statusBgColorClass, setstatusBgColorClass] = useState('bg-bgstatusYellow');
  const [statusIcon, setStatusIcon] = useState(faCheck);
  const [showPopup, setShowPopup] = useState(false);
  const [showPopup1, setShowPopup1] = useState(false);
  const [showTriggerPopup, setShowTriggerPopup] = useState(false);
  
  const lastIndex = name.lastIndexOf('/');
  const extractedName = name.substring(lastIndex + 1);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const handleCheckboxChange = (event) => {
    const { value, checked } = event.target;
    if (checked) {
      setCheckedValues([...checkedValues, value]);
    } else {
      setCheckedValues(checkedValues.filter(item => item !== value));
    }
  };
  const handleSelectTrigger = () => {
    setShowTriggerPopup(true);
  }

  const handleSelectTriggerClose = () => {
    setShowTriggerPopup(false);
  }

  const handleTrigger1 = () => {
    setShowPopup1(true);
  }

  const handleClosePopup1 = () => {
    setShowPopup1(false);
  }
  const handleTrigger = () => setShowPopup(true);
  const handleClosePopup = () => setShowPopup(false);

  const handleFlowDetailsClick = () => {
    navigate(`/workflow/detail/${logicAppName}/${extractedName}`);
  };

  useEffect(() => {
    axios.get(`${baseURL}/LogicAppWorkflow/WorkFlowLatestRunStatus?workflowName=${extractedName}`)
      .then(response => {
        const lastRunData = response.data;
        setlastrunStatus(lastRunData);

        if (lastRunData === 'Succeeded') {
          setStatusIcon(faCheck);
          setlastrunStatus('Last run is Success');
          setstatusTextColorClass('text-statusGreen');
          setstatusBgColorClass('bg-bgstatusGreen');
        } else if (lastRunData === 'Failed') {
          setStatusIcon(faTimes);
          setlastrunStatus('Last run is Fail');
          setstatusTextColorClass('text-statusRed');
          setstatusBgColorClass('bg-bgstatusRed');
        } else if (lastRunData === 'Workflow is not Ran.') {
          setStatusIcon(faCircleExclamation);
          setlastrunStatus('Workflow is not run.');
        }
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching last run:', error);
        setLoading(false);
      });
  }, []);
  
  const isMatchingSearch = extractedName.toLowerCase().includes(searchText.toLowerCase());

  if (!isMatchingSearch) return null; // If it doesn't match, don't render this ListItem

  return (
    <div className="flex flex-row bg-textOnPrimaryWhite justify-between my-1 border rounded-lg py-2 px-1 text-textSecondary border-grey-900">
      <div className="flex flex-row justify-start items-center px-2 w-1/5">
        <input 
          type="checkbox" 
          name={extractedName} 
          className="w-5 h-5 mx-2" 
          value={extractedName} 
          onClick={handleCheckboxChange} 
        />
        <div className="font-semibold" title={extractedName}>
          {extractedName.length < 25 ? extractedName : `${extractedName.slice(0, 25)}...`}
        </div>
      </div>

      <p className="text-textPrimary">Status: {status}</p>
      <p className="text-textPrimary">State: {state}</p>

      <div className="flex justify-center align-center w-1/3">
        <button 
          onClick={handleSelectTrigger} 
          className="text-buttonTextBlue bg-buttonBackgroundBlue border border-buttonBorderBlue rounded flex-1 flex justify-center items-center"
        >
          Trigger
        </button>
        <button 
          onClick={handleFlowDetailsClick} 
          className="text-buttonTextBlue bg-buttonBackgroundBlue border border-buttonBorderBlue rounded mx-2 flex-1 flex justify-center items-center"
        >
          Flow Details
        </button>
        <button 
          onClick={handleTrigger} 
          className="text-buttonTextBlue bg-buttonBackgroundBlue border border-buttonBorderBlue rounded p-1 flex justify-center items-center"
        >
          Create Test Cases
        </button>
        <button 
          onClick={handleTrigger1} 
          className="text-buttonTextBlue bg-buttonBackgroundBlue border border-buttonBorderBlue rounded mx-2 p-1 flex justify-center items-center"
        >
          Test Coverage
        </button>
      </div>

      {showPopup && <Popup onClose={handleClosePopup} triggeredworkflowname={extractedName} />}
      {showPopup1 && <TestCoveragePopup onClose={handleClosePopup1} triggeredworkflowname={extractedName} />}
      {showTriggerPopup && <TriggerPopup onClose={handleSelectTriggerClose} triggeredworkflowname={extractedName} />}

      {loading ? (
        <div role="status" className="w-1/6">
          <Spinner />
        </div>
      ) : (
        <p className="w-1/6 h-7">
          <span className={`ml-2 rounded-full px-4 ${statusTextColorClass} ${statusBgColorClass}`}>
            <FontAwesomeIcon icon={statusIcon} /> {lastrunStatus}
          </span>
        </p>
      )}
    </div>
  );
};

export default ListItem;
