import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ListItem from './ListItem';
import { useParams } from 'react-router-dom';
import Breadcrumb from './Breadcrumb';
import { baseURL } from '../../config';

const DisplayList = () => {
  const { logicAppName } = useParams();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [checkedValues, setCheckedValues] = useState([]);
  const [searchText, setSearchText] = useState('');
  
  const breadcrumbItems = [
    { label: 'Home', path: '/' },
    { label: 'Workflows' },
  ];

  useEffect(() => {
    fetchAllworkflows();
  }, []);

  const fetchAllworkflows = async () => {
    try {
      const response = await axios.get(
        `${baseURL}/LogicAppWorkflow/GetAllWorkflows?logicAppName=${logicAppName}`
      );

      // Sort alphabetically by extracted name (after last '/')
      const sortedData = response.data.sort((a, b) => {
        const nameA = a.name.substring(a.name.lastIndexOf('/') + 1).toLowerCase();
        const nameB = b.name.substring(b.name.lastIndexOf('/') + 1).toLowerCase();
        return nameA.localeCompare(nameB);
      });

      setData(sortedData);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  const filteredData = data
    .filter(item => item.name.toLowerCase().includes(searchText.toLowerCase()))
    .sort((a, b) => {
      const nameA = a.name.substring(a.name.lastIndexOf('/') + 1).toLowerCase();
      const nameB = b.name.substring(b.name.lastIndexOf('/') + 1).toLowerCase();
      return nameA.localeCompare(nameB);
    });

  const indexOfLastItem = Math.min(currentPage * itemsPerPage, filteredData.length);
  const indexOfFirstItem = Math.min((currentPage - 1) * itemsPerPage, filteredData.length);
  const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div>
      <Breadcrumb items={breadcrumbItems} logicAppName={logicAppName} />
      {loading ? (
        <div>Loading...</div>
      ) : error ? (
        <div>{error}</div>
      ) : (
        <div>
          {/* Search Box */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
            <input
              type="text"
              placeholder="Search Workflow..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              style={{
                padding: '8px',
                borderRadius: '4px',
                border: '1px solid #ccc',
                width: '200px',
              }}
            />
          </div>

          {/* Workflow List */}
          {currentItems.map(item => (
            <div key={item.id}>
              <ListItem
                name={item.name}
                status={item.properties.flowState}
                location={item.location}
                lastrun={item.lastrun}
                state={item.properties.health.state}
                checkedValues={checkedValues}
                setCheckedValues={setCheckedValues}
                logicAppName={logicAppName}
                searchText={searchText}
              />
            </div>
          ))}

          {/* Pagination */}
          <div className="flex justify-between bg-white h-10 py-1 mx-1">
            <div className='ml-1'>
              {indexOfFirstItem + 1} to {indexOfLastItem} of {filteredData.length}
            </div>
            {filteredData.length > itemsPerPage && (
              <div className='flex justify-between'>
                <button
                  onClick={() => currentPage > 1 && paginate(currentPage - 1)}
                  className='px-3 py-1 mx-1 rounded-full focus:bg-buttonPrimary focus:text-textOnPrimaryWhite text-buttonPrimary'
                  disabled={currentPage === 1}
                >
                  &lt;
                </button>

                <ul className="flex flex-row mx-1">
                  {Array.from({ length: Math.ceil(filteredData.length / itemsPerPage) }).map((_, index) => (
                    <li key={index} className={currentPage === index + 1 ? 'active' : ''}>
                      <button
                        onClick={() => paginate(index + 1)}
                        className={`px-3 py-1 mx-1 rounded-full ${
                          currentPage === index + 1
                            ? 'bg-buttonPrimary text-textOnPrimaryWhite'
                            : 'text-buttonPrimary'
                        }`}
                      >
                        {index + 1}
                      </button>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() =>
                    currentPage < Math.ceil(filteredData.length / itemsPerPage) &&
                    paginate(currentPage + 1)
                  }
                  className='px-3 py-1 mx-1 rounded-full focus:bg-buttonPrimary focus:text-textOnPrimaryWhite text-buttonPrimary'
                  disabled={currentPage === Math.ceil(filteredData.length / itemsPerPage)}
                >
                  &gt;
                </button>
              </div>
            )}
            <div>
              Rows per page :
              <select
                className='mx-2 border rounded'
                value={itemsPerPage}
                onChange={(e) => setItemsPerPage(parseInt(e.target.value))}
              >
                {[5, 6, 7, 8, 9, 10].map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DisplayList;
