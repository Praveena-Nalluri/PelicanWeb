import React, { useState, useEffect } from "react";
import axios from "axios";
import { baseURL } from "../../config";

const AutoTriggerUploadToBob = ({ onClose }) => {
  const [details, setDetails] = useState("");  // Store response data from API
  const [loading, setLoading] = useState(false);  // State for loading indicator
  const [error, setError] = useState("");  // Error message for API call

  // Automatically trigger API call when the component mounts
  useEffect(() => {
    setLoading(true);

    axios
      .get(`${baseURL}/LogicAppWorkflow/UploadToBlob`)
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
  }, []);  // Empty dependency array ensures it runs once when component mounts

  return (
    <div className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50 z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-[40rem]">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Upload To Blob</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800 text-xl"
          >
            ×
          </button>
        </div>

        {/* Loading Spinner */}
        {loading && (
          <div className="flex justify-center mb-4">
            <div className="border-t-4 border-blue-500 border-solid w-12 h-12 rounded-full animate-spin"></div>
          </div>
        )}

        {/* API Response or Error */}
        {error && (
          <div className="mb-4 text-center text-red-500 font-medium">
            {error}
          </div>
        )}

        {details && !loading && (
          <div className="mb-4 text-center text-blue-500 font-medium">
            Message: {details}
          </div>
        )}
      </div>
    </div>
  );
};

export default AutoTriggerUploadToBob;
