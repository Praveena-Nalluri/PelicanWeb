import React, { useState, useEffect } from 'react';
import axios from 'axios';
import LandingList from '../components/LandingList';
import ErrorComponent from '../components/ErrorComponent'
import { baseURL } from '../../config';

const PaginatedList = ({refresh}) => {
  const apiEndpoint = "/LogicAppWorkflow/GetAllStandardLogicApps";
  const fullURL = `${baseURL}${apiEndpoint}`;

  const [itemsData, setItemsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(5); //define itemsPerPage
  const [error, setError] = useState(null);

  useEffect(() => {
    
    fetchData();
  }, [refresh,fullURL]);
 
  const fetchData = async () => {
    try {
      setError(null);
      const response = await axios.get(fullURL);
      console.log(response.data);
      setItemsData(response.data);
      setLoading(false);
    } catch (error) {
      setError(error)
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  


  const indexOfLastItem = Math.min(currentPage * itemsPerPage, itemsData.length);
  const indexOfFirstItem = Math.min((currentPage - 1) * itemsPerPage, itemsData.length);
  const currentItems = itemsData.slice(indexOfFirstItem, indexOfLastItem);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);
  

  return (
    <>
    
      {loading ? (
        // <div>Loading...</div>
        <div role="status" className='w-1/6'>
        <svg aria-hidden="true" className="w-8 h-7 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor" />
          <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill" />
        </svg>
        <span className="sr-only">Loading...</span>
      </div>
      ) : (
        error?<ErrorComponent errorMessage={error.message}/>:
        currentItems.map((item, idx) => (
          <div key={idx}>
            <LandingList
              name={item.name}
              location={item.location}
              created={item.created}
              defects={item.defects}
              refresh={refresh}
               // Now using status fetched from the API
            />
          </div>
        ))
      )}
      <div className="mt-4 flex justify-between">
        <div>{indexOfFirstItem + 1} to {indexOfLastItem} of {itemsData.length}</div>
        {itemsData.length > itemsPerPage && (
          <div className='flex justify-between'>
            <ul className="pagination flex flex-row">
              {Array.from({ length: Math.ceil(itemsData.length / itemsPerPage) }).map((_, index) => (
                <li key={index} className={currentPage === index + 1 ? 'active' : ''}>
                  <button
                    onClick={() => paginate(index + 1)}
                    className="px-3 py-1 mx-1 bg-blue-500 text-white rounded hover:bg-blue-600 focus:outline-none focus:bg-blue-600"
                  >
                    {index + 1}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div>Rows per page: {itemsPerPage}</div>
      </div>
      </>
  );
};

export default PaginatedList;


// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import LandingList from '../components/LandingList';

// const PaginatedList = () => {
//   const baseURL = "https://localhost:7160/LogicAppWorkflow/GetAllStandardLogicApps";
//   const [itemsData, setItemsData] = useState([]);
//   const [workflowsCount, setWorkflowsCount] = useState(0);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchData();
//     fetchWorkflowsCount();
//   }, []);

//   const fetchData = async () => {
//     try {
//       const response = await axios.get(baseURL);
//       const modifiedData = await Promise.all(response.data.map(async (item) => {
//         const statusResponse = await axios.get(`https://localhost:7160/LogicAppWorkflow/IsStandardAppRunning?logicAppName=${item.name}`);
//         console.log(statusResponse);
//         return { ...item, status: statusResponse.data }; // Appending status to item
//       }));
//       setItemsData(modifiedData);
//       setLoading(false);
//     } catch (error) {
//       console.error('Error fetching data:', error);
//       setLoading(false);
//     }
//   };

//   const fetchWorkflowsCount = async () => {
//     try {
//       const response = await axios.get('https://localhost:7160/LogicAppWorkflow/GetAllWorkflows');
//       setWorkflowsCount(response.data.length);
//     } catch (error) {
//       console.error('Error fetching workflows count:', error);
//     }
//   };

//   return (
//     <div>
//       {loading ? (
//         <div>Loading...</div>
//       ) : (
//         itemsData.map((item, idx) => (
//           <div key={idx}>
//             <LandingList
//               name={item.name}
//               location={item.location}
//               created={item.created}
//               workflows={workflowsCount}
//               defects={item.defects}
//               status={item.status} // Now using status fetched from the API
//             />
//           </div>
//         ))
//       )}
//       <div className="mt-4 flex justify-between">
          
//           <div className=''>{indexOfFirstItem+1} to {indexOfLastItem} of {data.length}</div>
//             {data.length > itemsPerPage && (
//               <div className='flex justify-between'>
                
//                 <ul className="pagination flex flex-row">
//                 {Array.from({ length: Math.ceil(data.length / itemsPerPage) }).map((_, index) => (
//                   <li key={index} className={currentPage === index + 1 ? 'active' : ''}>
//                     <button
//                       onClick={() => paginate(index + 1)}
//                       className="px-3 py-1 mx-1 bg-blue-500 text-white rounded hover:bg-blue-600 focus:outline-none focus:bg-blue-600"
//                     >
//                       {index + 1}
//                     </button>
//                   </li>
//                 ))}
//               </ul>
//               </div>
              
//             )}
//             <div className=''>Rows per page : {itemsPerPage}</div>
//           </div>
//     </div>
//   );
// };

// export default PaginatedList;
