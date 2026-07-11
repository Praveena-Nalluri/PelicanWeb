// import React, { useEffect, useState } from 'react';
// import { useParams } from 'react-router-dom';
// import axios from 'axios';
// import ErrorComponent from '../components/ErrorComponent';
// import Breadcrumb from '../components/Breadcrumb';

// const FlowsListN = () => {
//   const { workflowName, logicAppName } = useParams();
//   const [data, setData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [openFlowIndex, setOpenFlowIndex] = useState(null);
//   const breadcrumbItems = [
//     { label: 'Home', path: '/' },
//     { label: 'Workflow', path: `/workflows/${logicAppName}` },
//     { label: 'Flows' },
//   ];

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
//   }, [workflowName]);

//   if (loading) {
//     return (
//       <div role="status" className="flex justify-center items-center h-full">
//         <svg aria-hidden="true" className="w-10 h-10 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
//           <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor" />
//           <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill" />
//         </svg>
//         <span className="sr-only">Loading...</span>
//       </div>
//     );
//   }

//   if (error) {
//     return <ErrorComponent errorMessage={error.message} />;
//   }

//   const toggleFlow = (index) => {
//     setOpenFlowIndex((prevIndex) => (prevIndex === index ? null : index));
//   };

//   return (
//     <>
//       <Breadcrumb items={breadcrumbItems} />
//       <div className="max-h-[calc(100vh-200px)] overflow-y-auto p-4 mt-6">
//         <table className="min-w-full bg-white border border-gray-300">
//           <thead className='top-10'>
//             <tr className="bg-gray-100">
//               <th className="py-2 px-4 border-b border-gray-300">Flow Number</th>
//               <th className="py-2 px-4 border-b border-gray-300">Steps</th>
//             </tr>
//           </thead>
//           <tbody>
//             {data?.map((flow, idx) => (
//               <tr key={idx} className="even:bg-gray-50">
//                 <td className="py-2 px-4 border-b border-gray-300 text-center">{idx + 1}</td>
//                 <td className="py-2 px-4 border-b border-gray-300">
//                   <div className="flex flex-col items-start">
//                     {flow.map((step, stepIdx) => (
//                       <div key={stepIdx} className="flex items-center mb-2">
//                         <div className="flex items-center justify-center w-6 h-6 border-2 border-blue-500 rounded-full bg-white text-blue-500 font-semibold">
//                           {stepIdx + 1}
//                         </div>
//                         <span className="ml-2">{step}</span>
//                         {stepIdx < flow.length - 1 && (
//                           <div className="w-10 border-t-2 border-blue-500 mx-2"></div>
//                         )}
//                       </div>
//                     ))}
//                   </div>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </>
//   );
// };

// export default FlowsListN;



import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import Flow from '../components/Flow';
import ErrorComponent from '../components/ErrorComponent';
import Breadcrumb from '../components/Breadcrumb';
import { baseURL } from '../../config';

const FlowsListN = () => {
  const { workflowName,logicAppName} = useParams();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [openFlowIndex, setOpenFlowIndex] = useState(null);
  const breadcrumbItems = [
    { label: 'Home', path: '/' },
    { label: 'Workflow', path: `/workflows/${logicAppName}` },
    { label: 'Paths' },
  ];
  

  useEffect(() => {
    const fetchAllFlows = async () => {
      try {
        const response = await axios.get(`${baseURL}/LogicAppWorkflow/GetFlows?workflowName=${workflowName}`);
        const arrayOfArrays = response.data;
        setData(arrayOfArrays);
        setLoading(false);
        console.log(location.logicAppName);
      } catch (error) {
        console.error('Error fetching data:', error);
        setLoading(false);
        setError(error);
      }
    };

    fetchAllFlows();

  }, [workflowName]);

  if (loading) {
    return <div role="status" className='h-full'>
      <svg aria-hidden="true" className="w-10 h-10 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor" />
        <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill" />
      </svg>
      <span className="sr-only">Loading...</span>
    </div>;
  }

  if (error) {
    return <ErrorComponent errorMessage={error.message} />;
  }

  const toggleFlow = (index) => {
    setOpenFlowIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
  <>
    <Breadcrumb items={breadcrumbItems} flowname ={workflowName} logicAppName={logicAppName}/>
    {/* <div> WF Name :{workflowName}</div> */}
    <div style={{ maxHeight: 'calc(100vh - 200px)', overflowY: 'auto' }}>

    {data?.map((flow, idx) => (
        <Flow key={idx} flowNum={idx} arrayOfSteps={flow}/>
    ))}
    </div>
   
    </>




  );
};

export default FlowsListN;
