import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ListItem from './ListItem';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {faArrowRotateRight,faBan,faTrashCan,faMessage,faPlay} from '@fortawesome/free-solid-svg-icons';
import { baseURL } from '../../config';

const DisplayList2 = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  // useEffect(() => {
  //   const fetchData = () => {
  //     axios.get('https://localhost:7160/LogicAppWorkflow/GetAllWorkflows')
  //       .then(response => {
  //         setData(response.data);
  //         setError(null);
  //       })
  //       .catch(error => {
  //         console.error('Error fetching data from GetAllWorkflows: ', error);
  //         setError('Error fetching data. Please try again later.');
  //       })
  //       .finally(() => {
  //         setLoading(false); // reset loading state to false regardless of success or failure
  //       });
  //   };

  //   fetchData();
  // }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('${baseURL}/LogicAppWorkflow/GetAllWorkflows').then();
        const allWorkflows = response.data;
        console.log(allWorkflows);

        // Fetch last run status for each workflow and rendering it after each lastrun received
        const workflowsWithLastRun = await Promise.all(
          allWorkflows.map(async (workflow) => {
            try {
              const lastIndex = workflow.name.lastIndexOf('/');
              const extractedName = workflow.name.substring(lastIndex + 1);
              const runStatusResponse = await axios.get(`${baseURL}/LogicAppWorkflow/WorkFlowLatestRunStatus?workflowName=${extractedName}`);
              const lastRun = runStatusResponse.data;//runStatusResponse.data
              return { ...workflow, lastrun: lastRun };
            } catch (error) {
              console.error(`Error fetching last run status for ${workflow.name}:`, error);
              return { ...workflow, lastrun: 'Latest Run is Exception' }; 
            }
          })
        );

        setData(workflowsWithLastRun);
        setError(null);
      } catch (error) {
        console.error('Error fetching data from GetAllWorkflows:', error);
        setError('Error fetching data. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);



  const indexOfLastItem = Math.min(currentPage * itemsPerPage, data.length);
  const indexOfFirstItem = Math.min((currentPage - 1) * itemsPerPage, data.length);
  const currentItems = data.slice(indexOfFirstItem, indexOfLastItem);


  const paginate = pageNumber => setCurrentPage(pageNumber);

  return (
    <div>
      {loading ? (
        <div>Loading...</div>
      ) : error ? (
        <div>{error}</div>
      ) : (
        <div>
          <div className='flex justify-end my-1 rounded-lg'> 
            
            <button className='bg-blue-100 mx-2 py-1 px-2 border border-blue-700 rounded-lg'><FontAwesomeIcon icon={faPlay} /><span className='mx-1'>Run</span></button>
            <button className='bg-blue-100 mx-3 py-1 px-2 border border-blue-700 rounded-lg'><FontAwesomeIcon icon={faArrowRotateRight} /><span className='mx-1'>Refresh</span></button>
            <button className='bg-blue-100 mx-2 px-1 border border-blue-700 rounded-lg'><FontAwesomeIcon icon={faBan} /><span className='mx-1'>Disable</span></button>
            <button className='bg-blue-100 mx-3 px-1 border border-blue-700 rounded-lg'><FontAwesomeIcon icon={faTrashCan} /><span className='mx-1'>Delete</span></button>
            <button className='bg-blue-100 mx-3 px-1 border border-blue-700 rounded-lg'><FontAwesomeIcon icon={faMessage} /><span className='mx-1'>Feedback</span></button> 
          </div>
          {currentItems.map(item => (
            <ListItem key={item.id} name={item.name} status={item.properties.flowState} location={item.location} lastrun={item.lastRun} />
          ))}

          {/* Pagination buttons */}
          <div className="mt-4 flex justify-between">
          
          <div className=''>{indexOfFirstItem+1} to {indexOfLastItem} of {data.length}</div>
            {data.length > itemsPerPage && (
              <div className='flex justify-between'>
                
                <ul className="pagination flex flex-row">
                {Array.from({ length: Math.ceil(data.length / itemsPerPage) }).map((_, index) => (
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
            <div className=''>Rows per page : {itemsPerPage}</div>
          </div>
        </div>
      )}
    </div>
  );
}

export default DisplayList2;