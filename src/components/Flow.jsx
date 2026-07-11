
import React, { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck, faTimes,faGreaterThan } from '@fortawesome/free-solid-svg-icons';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Flow = ({ arrayOfSteps, flowNum }) => {

  const [collapsed, setCollapsed] = useState(true);

  const toggleCollapse = () => {
    setCollapsed(!collapsed);
  };

  const [lastrunStatus, setlastrunStatus] = useState('Succeeded');
  const [statusIcon, setStatusIcon] = useState(faCheck);

  const handleTrigger=(e)=>{
    e.stopPropagation();
    console.log('triger is clicked');
    toast.info(`Flow ${flowNum+1} is triggered!`);
  };


  return (
    <div className="bg-white rounded-md overflow-hidden mt-4">
      
      {/* Collapsible Header */}
      <div className="font-semibold ml-2">Path {flowNum + 1}</div>
      <div className="bg-white px-3 flex justify-between items-center cursor-pointer" onClick={toggleCollapse}>

        <div className="w-1/5 mb-1 pr-2">
          <label className="block text-sm font-medium text-gray-700">Identifier:</label>
          <span className="block text-gray-600">Value 1</span>
        </div>
        <div className="w-1/5 mb-2 pr-2">
          <label className="block text-sm font-medium text-gray-700">Start Time:</label>
          <span className="block text-gray-600">20/12/2023, 1:36:27 pm</span>
        </div>
        <div className="w-1/5 mb-2 pr-2">
          <label className="block text-sm font-medium text-gray-700">Duration:</label>
          <span className="block text-gray-600">7:36 Seconds</span>
        </div>
        {/* <div className="w-1/5 mb-2 pr-2">
          <ToastContainer
            position="bottom-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
            transition:Zoom/>
          <button className="text-blue-500 bg-blue-100 border border-blue-600  rounded flex-1 mx-2 px-2 py-1" onClick={handleTrigger}>Trigger</button>
        </div> */}
        <div className="w-1/5 mb-2">
          <span className={`ml-2 rounded-full px-4 text-green-700  bg-green-100`}>
            <FontAwesomeIcon icon={statusIcon} /> {lastrunStatus}
          </span>
        </div>
        <svg className={`h-6 w-6 ${collapsed ? 'transform rotate-0' : 'transform rotate-180'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
        </svg>
      </div>
      {/* Collapsible Content */}

       
      <div className={`${collapsed ? 'hidden' : 'block'} flex flex-wrap `} style={{ maxWidth: "1380px", background: "#E8F0FF" }}>

        {arrayOfSteps.map((eachStep, idx) => (
          <div className='flex mt-1' key={idx}>
            <div className="flex flex-col items-center ml-4 p-1 w-[140px] flex-wrap break-words">
              <div className="w-6 h-6 bg-textOnPrimaryWhite rounded-full flex items-center justify-center">
                {idx + 1}
              </div>
              <p className="text-sm w-full pl-5 mt-1">
                {eachStep}
              </p>
            </div>
            {idx < arrayOfSteps.length - 1 && <hr className="border-gray-600 w-10 mt-4" />}
          </div>
        ))}

                {/* {arrayOfSteps.map((eachStep, idx) => (
          <div className='flex mt-2' key={idx}>
            <div className="flex flex-col items-center ml-4 p-1 w-[140px] flex-wrap break-words">
              <div className="w-6 h-6 bg-textOnPrimaryWhite rounded-full flex items-center justify-center">
                {idx + 1}
              </div>
              <p className="text-sm w-full pl-5 mt-1">
                {eachStep}
              </p>
            </div>
          </div>
        ))} */}



      </div>
      
    </div>
    
  );
};

export default Flow


// import React, { useState } from 'react'
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faCheck, faTimes } from '@fortawesome/free-solid-svg-icons';

// const Flow = ({ arrayOfSteps, flowNum }) => {

//   const [collapsed, setCollapsed] = useState(true);
//   const chunkArray = (array, chunkSize) => {
//     const result = [];
//     for (let i = 0; i < array.length; i += chunkSize) {
//       result.push(array.slice(i, i + chunkSize));
//     }
//     return result;
//   };
  

//   const toggleCollapse = () => {
//     setCollapsed(!collapsed);
//   };

//   const [lastrunStatus, setlastrunStatus] = useState('Succeeded');
//   const [statusIcon, setStatusIcon] = useState(faCheck);
//   const rows = chunkArray(arrayOfSteps, 8);


//   return (
//     <div className="bg-white rounded-md overflow-hidden mt-4">
//       {/* Collapsible Header */}
//       <div className="font-semibold ml-2">Flow {flowNum + 1}</div>
//       <div className="bg-white px-3 flex justify-between items-center cursor-pointer" onClick={toggleCollapse}>

//         <div className="w-1/5 mb-1 pr-2">
//           <label className="block text-sm font-medium text-gray-700">Identifier:</label>
//           <span className="block text-gray-600">Value 1</span>
//         </div>
//         <div className="w-1/5 mb-2 pr-2">
//           <label className="block text-sm font-medium text-gray-700">Start Time:</label>
//           <span className="block text-gray-600">20/12/2023, 1:36:27 pm</span>
//         </div>
//         <div className="w-1/5 mb-2 pr-2">
//           <label className="block text-sm font-medium text-gray-700">Duration:</label>
//           <span className="block text-gray-600">7:36 Seconds</span>
//         </div>
//         <div className="w-1/5 mb-2 pr-2">
//           <button className="text-blue-500 bg-blue-100 border border-blue-600  rounded flex-1 mx-2 px-2 py-1">Trigger</button>
//         </div>
//         <div className="w-1/5 mb-2">
//           <span className={`ml-2 rounded-full px-4 text-green-700  bg-green-100`}>
//             <FontAwesomeIcon icon={statusIcon} /> {lastrunStatus}
//           </span>
//         </div>
//         <svg className={`h-6 w-6 ${collapsed ? 'transform rotate-0' : 'transform rotate-180'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
//         </svg>
//       </div>
//       {/* Collapsible Content */}

       
//         <div className={`${collapsed ? 'hidden' : 'block'} flex `} style={{ maxWidth: "1400px" , background:"skyblue"}}>
          
//         <div>
//       {rows.map((row, rowIndex) => (
//         <div key={rowIndex} className="flex flex-row mb-3">
//           {row.map((eachStep, idx) => (
//             <div key={idx} className="flex flex-col items-center space-x-2 mb-3 ml-4 max-w-30">
//               <div className="w-6 h-6 bg-buttonBorderBlue rounded-full flex items-center justify-center">
//                 {rowIndex * 8 + idx + 1}
//               </div>
//               <p className="text-sm">{eachStep}</p>
//             </div>
//           ))}
//         </div>
//       ))}
//     </div>
          
//         </div>
      
//     </div>
//   );
// };

// export default Flow