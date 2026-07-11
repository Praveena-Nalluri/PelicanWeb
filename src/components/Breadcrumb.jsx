import React from 'react';
import { useNavigate } from 'react-router-dom';

const Breadcrumb = ({ items = [], flowname, logicAppName }) => {
  const navigate = useNavigate();

  const handleItemClick = (path) => {
    navigate(path);
  };

  // Check if both "Workflow" and "Flows" are present in the breadcrumb labels
  const hasWorkflowAndFlows = items.some(item => item.label === 'Workflow') && items.some(item => item.label === 'Paths');

  return (
    <>
    <nav className="flex justify-between px-2 py-1" aria-label="Breadcrumb">
      <ol className="inline-flex items-center space-x-1 md:space-x-2 rtl:space-x-reverse">
        {items.map((item, index) => (
          <li
            key={index}
            className="inline-flex items-center"
            onClick={() => handleItemClick(item.path)}
          >
            {index === 0 ? (
              <button
                className="inline-flex items-center text-sm font-medium text-gray-700 hover:text-blue-600 dark:text-gray-400 dark:hover:text-white focus:outline-none"
                aria-label={item.label}
              >
                {item.label}
              </button>
            ) : (
              <>
                <svg
                  className="rtl:rotate-180 w-3 h-3 mx-1 text-gray-400"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 6 10"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m1 9 4-4-4-4"
                  />
                </svg>
                <button
                  className="ms-1 text-sm font-medium text-gray-700 hover:text-blue-600 dark:text-gray-400 dark:hover:text-white focus:outline-none"
                  aria-label={item.label}
                >
                  {item.label}
                </button>
              </>
            )}
          </li>
        ))}
      </ol>
    </nav>
    <div className="mt-4 flex justify-between items-center">
        {/* Workflow section aligned left */}
        <div className="flex items-center gap-2">
          <span className="text-blue-600 text-sm">Logic App:</span>
          <span className="text-gray-600 text-sm">{logicAppName}</span>
        </div>

        {/* Path section aligned right */}
        {hasWorkflowAndFlows && (
           <div className="flex items-center gap-2">
           <span className="text-blue-600 text-sm">Workflow:</span>
           <span className="text-gray-600 text-sm">{flowname}</span>
         </div>
        )}
       
      </div>
    </>
  );
};

export default Breadcrumb;
