// TriggerPopup.jsx
import React, { useState } from 'react';
import AutoTrigger from './AutoTrigger';
import AutoTriggerReciveMessage from './AutoTriggerReciveMessage';
import AutoTriggerUploadToBob from './AutoTriggerUploadToBob';
import ManualTrigger from './ManualTrigger';
import AutoHttpTrigger from './AutoHttpTrigger';


const TriggerPopup = ({ onClose, triggeredworkflowname }) => {
  const [triggerType, setTriggerType] = useState(''); // State to store selected trigger type
  const [showPopup, setShowPopup] = useState(null); // State to control which popup to show
  const [showManualPopup, setShowManualPopup] = useState(false);

  const handleTriggerChange = (e) => {
    setTriggerType(e.target.value);
  };

  const handleAutoTrigger = () => {
    if (triggeredworkflowname === 'nife-httpreceive-onramp-wf') {
      setShowPopup('autoHttpTrigger');
    } else if (triggeredworkflowname === 'nife-queuesend-wf') {
      setShowPopup('autoTrigger');
    } else if (triggeredworkflowname.startsWith('nife-queuereceive-onramp')) {
      setShowPopup('autoTriggerReceive');
    } else if (triggeredworkflowname === 'nife-blobsend-wf') {
      setShowPopup('autoTrigger2');
    }
  };

  const handleManualTrigger = () => {
    setShowManualPopup(true); // Open ManualTrigger popup
  };

  const handleManualClosePopup = () => {
    setShowManualPopup(false); // Close ManualTrigger popup
  };

  const handleClosePopup = () => {
    setShowPopup(null); // Close the current popup
  };

  return (
    <div className="fixed top-0 left-0 w-full h-full flex justify-center items-center bg-gray-800 bg-opacity-75">
      <div className="bg-white p-8 rounded shadow-md w-96 flex flex-col relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-800 text-xl"
        >
          ×
        </button>

        <div className="mb-4">
          <h2 className="text-lg font-semibold">Triggers: {triggeredworkflowname}</h2>
        </div>

        <div className="mb-4">
          <ul className="list-disc pl-6">
            <li className="flex items-center mb-3">
              <input
                id="autoTrigger"
                type="radio"
                value="AutoTrigger"
                checked={triggerType === 'AutoTrigger'}
                onChange={handleTriggerChange}
                className="mr-2"
              />
              <label htmlFor="autoTrigger" className="text-sm font-medium">Trigger from Pelican</label>
            </li>

            <li className="flex items-center">
              <input
                id="manualTrigger"
                type="radio"
                value="ManualTrigger"
                checked={triggerType === 'ManualTrigger'}
                onChange={handleTriggerChange}
                className="mr-2"
              />
              <label htmlFor="manualTrigger" className="text-sm font-medium">Trigger from LogicApp</label>
            </li>
          </ul>
        </div>

        <div className="mt-auto flex justify-end space-x-2">
          <button
            onClick={onClose}
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-1 px-3 rounded"
          >
            Cancel
          </button>
          <button
            onClick={triggerType === 'AutoTrigger' ? handleManualTrigger: handleAutoTrigger}
            className="bg-gray-500 hover:bg-gray-600 text-white font-bold py-1 px-3 rounded"
          >
            Continue
          </button>
        </div>

        {showPopup === 'autoHttpTrigger' && (
          <AutoHttpTrigger
            onClose={onClose} // TriggerPopup closes after AutoHttpTrigger renders
            triggeredworkflowname={triggeredworkflowname}
          />
        )}
        {showPopup === 'autoTrigger' && (
          <AutoTrigger
            onClose={handleClosePopup}
            triggeredworkflowname={triggeredworkflowname}
          />
        )}
        {showPopup === 'autoTriggerReceive' && (
          <AutoTriggerReciveMessage
            onClose={handleClosePopup}
            triggeredworkflowname={triggeredworkflowname}
          />
        )}
        {showPopup === 'autoTrigger2' && <AutoTriggerUploadToBob onClose={handleClosePopup} />}
        {showManualPopup && <ManualTrigger onClose={handleManualClosePopup} triggeredworkflowname={triggeredworkflowname} />}
      </div>
    </div>
  );
};

export default TriggerPopup;
