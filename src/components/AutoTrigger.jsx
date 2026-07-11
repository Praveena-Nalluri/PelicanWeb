import React, { useState } from "react";
import axios from "axios";
import { baseURL } from "../../config";

const AutoTrigger = ({ onClose, triggeredworkflowname }) => {
  const [value, setValue] = useState("");  // Keep state for string input
  const [error, setError] = useState("");  // Error message for validation
  const [details, setDetails] = useState("");  // Optional state for coverage details
  const [loading, setLoading] = useState(false);  // State for loading indicator

  // Handle input change, allowing any string message
  const handleValueChange = (e) => {
    const inputValue = e.target.value;
    setValue(inputValue);  // Set the string input directly
    setError("");  // Clear error on input change
  };

  const handleOkClick = () => {
    // Example validation if string input is required
    if (value.trim() === "") {
      setError("Please enter a valid message");
      return;
    }

    // Show loader and start the request
    setLoading(true);
    triggeredworkflowname ='pelicanqueue';
    axios
      .get(
        `${baseURL}/LogicAppWorkflow/SendMessageToQueue?queueName=${triggeredworkflowname}&message=${value}`
      )
      .then((response) => {
        console.log("Coverage Data:", response.data);
        setDetails(response.data);  // Set details from response
        setLoading(false);  // Hide loader
      })
      .catch((error) => {
        console.error("Error fetching coverage details:", error);
        setError("Failed to fetch data");
        setLoading(false);  // Hide loader
      });
  };

  return (
    <div className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50 z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-[40rem]">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Sending Message to Queue</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800 text-xl"
          >
            ×
          </button>
        </div>

        {/* Coverage Details */}
        {details && (
          <div className="mb-4 text-center text-blue-500 font-medium">
            Message send to Queue
          </div>
        )}

        {/* Input Fields with Spacing */}
        {!loading && !details && (
          <div className="flex flex-wrap gap-4 mb-6">
            <div className="w-1/2">
              <label
                htmlFor="textInput"
                className="block text-sm font-medium mb-2"
              >
                Message:
              </label>
              <input
                id="textInput"
                type="text"  // Changed to type="text" to allow string input
                value={value}
                onChange={handleValueChange}
                placeholder="Enter your message"
                className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
              />
              {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
            </div>
          </div>
        )}

        {/* Loader */}
        {loading && (
          <div className="flex justify-center mb-4">
            <div className="border-t-4 border-blue-500 border-solid w-12 h-12 rounded-full animate-spin"></div>
          </div>
        )}

        {/* Buttons */}
        {!loading && !details && (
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
              Submit
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AutoTrigger;
