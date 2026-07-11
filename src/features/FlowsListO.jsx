import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import Flow from '../components/Flow';
import ErrorComponent from '../components/ErrorComponent';
import { baseURL } from '../../config';

const FlowsList = () => {
  const { workflowName } = useParams();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [openFlowIndex, setOpenFlowIndex] = useState(null);

  useEffect(() => {
    const fetchAllFlows = async () => {
      try {
        const response = await axios.get(`${baseURL}/LogicAppWorkflow/GetAllThePossibleFlows?workflowName=${workflowName}`);
        const arrayOfArrays = response.data;
        setData(arrayOfArrays);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching data:', error);
        setLoading(false);
        setError(error);
      }
    };

    fetchAllFlows();

  }, [workflowName]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <ErrorComponent errorMessage={error.message} />;
  }

  const toggleFlow = (index) => {
    setOpenFlowIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <div className="mt-5 overflow-auto"> {/* Add overflow-auto */}
      {data?.map((flow, idx) => (
        <div key={idx} className="border px-4 py-4 mb-1 bg-white w-full">
          <div
            className="flex justify-between items-center cursor-pointer"
            onClick={() => toggleFlow(idx)}
          >
            <h2 className="text-xl font-semibold mb-1">Flow {idx + 1}</h2>
            <span>{openFlowIndex === idx ? '-' : '+'}</span>
          </div>
          <div className="flex flex-row bg-white justify-between my-2 border rounded-lg py-2 px-1 text-blue-600 border-grey-900">
            <div>Location : asas</div>
            <div>Created : as</div>
            <div className="cursor-pointer">Workflows : <span> as</span></div>
            <div>Defects : asasasasa</div>
          </div>
          {openFlowIndex === idx && (
            <div className="flex space-x-6 ">
              {flow.map((step, stepIdx) => (
                <div key={stepIdx} className="flex items-center overflow-x-hidden">
                  <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                    {stepIdx + 1}
                  </div>
                  <div className="ml-2">{step}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default FlowsList;

// import React, { useEffect, useState } from 'react';
// import { useParams } from 'react-router-dom';
// import axios from 'axios';
// import Flow from '../components/Flow';
// import ErrorComponent from '../components/ErrorComponent';

// const FlowsList = () => {
//   const { workflowName } = useParams();
//   const [data, setData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [openFlowIndex, setOpenFlowIndex] = useState(null);

//   useEffect(() => {
//     const fetchAllFlows = async () => {
//       try {
//         const response = await axios.get(`https://localhost:7160/LogicAppWorkflow/GetAllThePossibleFlows?workflowName=${workflowName}`);
//         const arrayOfArrays = response.data;
//         setData(arrayOfArrays);
//         setLoading(false);
//       } catch (error) {
//         console.error('Error fetching data:', error);
//         setLoading(false);
//         setError(error);
//       }
//     };

//     fetchAllFlows();

//   }, []); // dependency on workflowName added

//   // Render loading state
//   if (loading) {
//     return <div>Loading...</div>;
//   }

//   // Render error state
//   if (error) {
//     return <ErrorComponent errorMessage={error.message} />
//   }

//   // Toggle the flow index to open/close the collapsible
//   const toggleFlow = (index) => {
//     if (openFlowIndex === index) {
//       setOpenFlowIndex(null);
//     } else {
//       setOpenFlowIndex(index);
//     }
//   };

//   return (
//     <div className='mt-5'>
//       {data?.map((flow, idx) => (
//         <div key={idx} className="border px-4 py-4 mb-1 bg-white w-full">
//           <div
//             className="flex justify-between items-center cursor-pointer"
//             onClick={() => toggleFlow(idx)}
//           >
//             <h2 className="text-xl font-semibold mb-1">Flow {idx + 1}</h2>
//             <span>{openFlowIndex === idx ? '-' : '+'}</span>
//           </div>
//           <div className="flex flex-row bg-white justify-between my-2 border rounded-lg py-2 px-1 text-blue-600 border-grey-900">

//             <div >Location : asas</div>
//             <div>Created : as</div>
//             <div  className='cursor-pointer '>Workflows : <span> as</span></div>
//             <div>Defects : asasasasa</div>
//           </div>

//           {openFlowIndex === idx && (
//             <div className="flex space-x-6">
//               {flow.map((step, stepIdx) => (
//                 <div key={stepIdx} className="flex items-center">
//                   <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
//                     {stepIdx + 1}
//                   </div>
//                   <div className="ml-2">{step}</div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       ))}
//     </div>
//   );
// };

// export default FlowsList;
