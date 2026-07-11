import React, { useState } from "react";
import axios from "axios";
import { baseURL } from "../../config";

const TestCoveragePopup = ({ onClose, triggeredworkflowname }) => {
  const [value, setValue] = useState("10");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [error, setError] = useState("");
  const [dateError, setDateError] = useState("");
  const [details, setDetails] = useState("");
  const [loading, setLoading] = useState(false);
  const [coverageFetched, setCoverageFetched] = useState(false);
  const [pathDetailsFetched, setPathDetailsFetched] = useState(false);
  const [pathDetails, setPathDetails] = useState({
    totalFlowsList: [[]],
    succededFlowsList: [[]],
  });

  const today = new Date().toISOString().split("T")[0];

  const handleValueChange = (e) => {
    const inputValue = e.target.value;
    if (/^\d*$/.test(inputValue)) {
      setValue(inputValue);
      setError("");
    } else {
      setError("Please enter a valid number");
    }
  };

  const handleStartDateChange = (e) => {
    setStartDate(e.target.value);
    if (endDate && e.target.value > endDate) {
      setDateError("Start date cannot be later than end date");
    } else {
      setDateError("");
    }
  };

  const handleEndDateChange = (e) => {
    setEndDate(e.target.value);
    if (startDate && e.target.value < startDate) {
      setDateError("End date cannot be earlier than start date");
    } else {
      setDateError("");
    }
  };

  const handleOkClick = () => {
    if (value === "") {
      setError("Please enter a valid number");
      return;
    }

    setLoading(true);

    axios
      .get(
        `${baseURL}/LogicAppWorkflow/GetCoverage?workflowName=${triggeredworkflowname}&&startDate=${startDate}&endDate=${endDate}&runCount=${value}`
      )
      .then((response) => {
        console.log("Coverage Data:", response.data);
        setDetails(response.data);
        setCoverageFetched(true);
      })
      .catch((error) => {
        console.error("Error fetching coverage details:", error);
        setError("Failed to fetch data");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const getPathDetails = () => {
    setLoading(true);

    axios
      .get(
        `${baseURL}/LogicAppWorkflow/GetPathList?workflowName=${triggeredworkflowname}&&startDate=${startDate}&endDate=${endDate}&runCount=${value}`
      )
      .then((response) => {
        setPathDetails(response.data);
        setPathDetailsFetched(true);
      })
      .catch((error) => {
        console.error("Error fetching path details:", error);
        setError("Failed to fetch data");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const totalFlows = pathDetails.totalFlowsList || [];
  const succeededFlows = pathDetails.succededFlowsList || [];

  return (
    <div className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50 z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-[40rem] max-h-[80vh] overflow-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Test Coverage</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800 text-xl"
          >
            ×
          </button>
        </div>

        {details && (
          <div className="mb-6">
            <h3 className="text-md font-semibold text-gray-800 mb-2">
              Coverage Summary
            </h3>
            <ul className="bg-gray-100 p-4 rounded text-sm text-gray-700">
              <li>
                <strong>Total Coverage:</strong> {details.totalCoveragePercent}%
              </li>
              <li>
                <strong>Total Flows:</strong> {details.totalFlows}
              </li>
              <li>
                <strong>Successful Flows:</strong> {details.totalSuccededFlows}
              </li>
              <li>
                <strong>Failure Flows/No Run:</strong> {details.totalFailures}
              </li>
            </ul>
          </div>
        )}

        {loading && (
          <div className="flex justify-center items-center my-4">
            <div className="w-8 h-8 border-t-4 border-blue-500 border-solid rounded-full animate-spin"></div>
          </div>
        )}

        {!coverageFetched && (
          <>
            <div className="flex flex-wrap gap-4 mb-6">
              <div className="w-1/2">
                <label
                  htmlFor="numberInput"
                  className="block text-sm font-medium mb-2"
                >
                  Historical Run count:
                </label>
                <input
                  id="numberInput"
                  type="text"
                  value={value}
                  onChange={handleValueChange}
                  placeholder="Only numbers allowed"
                  className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                />
                {error && (
                  <p className="text-red-500 text-sm mt-1">{error}</p>
                )}
              </div>

              <div className="w-1/2">
                <label
                  htmlFor="startDate"
                  className="block text-sm font-medium mb-2"
                >
                  Start Date:
                </label>
                <input
                  id="startDate"
                  type="date"
                  value={startDate}
                  onChange={handleStartDateChange}
                  max={today}
                  className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="w-1/2">
                <label
                  htmlFor="endDate"
                  className="block text-sm font-medium mb-2"
                >
                  End Date:
                </label>
                <input
                  id="endDate"
                  type="date"
                  value={endDate}
                  onChange={handleEndDateChange}
                  max={today}
                  className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                />
                {dateError && (
                  <p className="text-red-500 text-sm mt-1">{dateError}</p>
                )}
              </div>
            </div>

            <div className="flex justify-end mt-6">
              <button
                onClick={onClose}
                className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-2 px-4 rounded mr-2"
              >
                Cancel
              </button>
              <button
                onClick={handleOkClick}
                className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded"
              >
                Coverage
              </button>
            </div>
          </>
        )}

        {pathDetailsFetched && (
          <div className="mt-6">
            {totalFlows.length > 0 && (
              <div className="mb-4">
                <h3 className="text-md font-semibold text-blue-700 mb-2">
                  Total Flows
                </h3>
                <pre className="bg-blue-50 p-4 text-sm text-blue-800 border border-blue-200 rounded">
                  {JSON.stringify(totalFlows, null, 2)}
                </pre>
              </div>
            )}

            {succeededFlows.length > 0 && (
              <div className="mb-4">
                <h3 className="text-md font-semibold text-green-700 mb-2">
                  Succeeded Flows
                </h3>
                <pre className="bg-green-50 p-4 text-sm text-green-800 border border-green-200 rounded">
                  {JSON.stringify(succeededFlows, null, 2)}
                </pre>
              </div>
            )}
          </div>
        )}

        {coverageFetched && (
          <div className="flex justify-end mt-6">
            {!pathDetailsFetched && (
              <button
                onClick={getPathDetails}
                className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded mr-2"
              >
                PathDetails
              </button>
            )}
            <button
              onClick={onClose}
              className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-2 px-4 rounded"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TestCoveragePopup;
