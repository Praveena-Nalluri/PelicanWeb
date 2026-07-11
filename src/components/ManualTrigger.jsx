import React, { useState, useEffect } from "react";
import axios from "axios";
import { baseURL } from "../../config";

const ManualTrigger = ({ onClose, triggeredworkflowname }) => {
  const [triggerType, setTriggerType] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isTriggered, setIsTriggered] = useState(false);
  const [workflowSteps, setWorkflowSteps] = useState([]);
  const [details, setDetails] = useState("");
  const [httpResponse, setHttpResponse] = useState(null);
  const [payload, setPayload] = useState("");
  const [error, setError] = useState("");
  const [file, setFile] = useState(null);
  const [queueMessage, setQueueMessage] = useState("");

  useEffect(() => {
    if (triggeredworkflowname) {
      fetchTriggerType();
    }
  }, [triggeredworkflowname]);

  const fetchTriggerType = async () => {
    setLoading(true);
    try {
      const res = await axios.get(
        `${baseURL}/LogicAppWorkflow/GetTriggerType?workflowName=${triggeredworkflowname}`
      );
      setTriggerType(res.data[0].type);
    } catch (err) {
      console.error("Failed to fetch trigger type", err);
      setError("Failed to get trigger type.");
    } finally {
      setLoading(false);
    }
  };

  const handleHttpTrigger = async () => {
    if (!payload.trim()) {
      setError("Payload is required.");
      return;
    }

    try {
      const jsonPayload = JSON.stringify(JSON.parse(payload));
      setLoading(true);
      const response = await axios.post(
        `${baseURL}/LogicAppWorkflow/TriggerWithHttpDynamicPayload?workflowName=${triggeredworkflowname}&payload=${jsonPayload}`
      );
      setHttpResponse(response.data);
      setError("");
    } catch (err) {
      console.error("HTTP Trigger failed:", err);
      setError("Failed to trigger HTTP workflow.");
    } finally {
      setLoading(false);
    }
  };

  const handleBlobTrigger = async () => {
    if (!file) {
      setError("Please select a file.");
      return;
    }
    try {
      setLoading(true);
      // Read and validate the file content
      const text = await file.text();
      let jsonPayload;
      try {
        const parsed = JSON.parse(text); // Validate JSON
        jsonPayload = JSON.stringify(parsed); // Ensure valid JSON string
      } catch {
        setError("Invalid JSON file format. Please upload a valid JSON file.");
        setLoading(false);
        return;
      }

      // Encode for safe URL inclusion
      const encodedJson = encodeURIComponent(jsonPayload);
      const encodedWorkflowName = encodeURIComponent(
        triggeredworkflowname || "ReadBlob"
      );

      // Construct the final URL
      const url = `${baseURL}/LogicAppWorkflow/TriggerWithBlobContent?workflowName=${encodedWorkflowName}&jsonContent=${encodedJson}`;

      // Send POST request (with empty body)
      const response = await axios.post(url);

      setHttpResponse(response.data);
      setError("");
    } catch (err) {
      console.error("Blob Trigger failed:", err);
      setError("Failed to trigger blob workflow.");
    } finally {
      setLoading(false);
    }
  };

  const handleServiceBusTrigger = async () => {
    if (!queueMessage.trim()) {
      setError("Message cannot be empty.");
      return;
    }

    const encodedMessage = encodeURIComponent(queueMessage.trim());

    try {
      setLoading(true);
      const res = await axios.get(
        `${baseURL}/LogicAppWorkflow/SendMessageToQueue?queueName=pelicanqueue&message=${encodedMessage}`
      );
      setHttpResponse(res.data);
      setError("");
    } catch (err) {
      console.error("Service Bus Trigger failed:", err);
      setError("Failed to trigger Service Bus.");
    } finally {
      setLoading(false);
    }
  };

  const getActionDetails = async () => {
    setLoading(true);
    try {
      const [lastRunResponse, actionDetailsResponse] = await Promise.all([
        axios.get(
          `${baseURL}/LogicAppWorkflow/GetLastRunDetails?workflowName=${triggeredworkflowname}`
        ),
        axios.get(
          `${baseURL}/LogicAppWorkflow/GetActionDetails?workflowName=${triggeredworkflowname}`
        ),
      ]);
      setDetails(lastRunResponse.data);
      setWorkflowSteps(actionDetailsResponse.data);
      setIsTriggered(true);
    } catch (err) {
      console.error("Fetching action details failed", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50 z-50">
      <div className="bg-white rounded-lg shadow-lg p-4 w-[40rem] max-h-[80vh] overflow-y-auto relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-800 text-2xl"
        >
          &times;
        </button>

        <h4 className="text-lg font-semibold mb-4">
          Trigger Workflow: "{triggeredworkflowname}"
        </h4>

        {loading && <p className="text-blue-500">Loading...</p>}

        {error && <div className="text-red-600 mb-4">{error}</div>}

        {/* HTTP TRIGGER */}
        {!loading && triggerType === "Request" && !httpResponse && (
          <>
            <label className="block font-semibold mb-2">
              Enter JSON Payload:
            </label>
            <textarea
              rows={10}
              value={payload}
              onChange={(e) => {
                setPayload(e.target.value);
                setError("");
              }}
              className="w-full border p-2 font-mono text-sm rounded"
              placeholder='{"key":"value"}'
            ></textarea>
            <div className="mt-4 flex justify-end space-x-2">
              <button
                onClick={handleHttpTrigger}
                className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
              >
                Trigger HTTP
              </button>
            </div>
          </>
        )}

        {/* BLOB TRIGGER */}
        {!loading && triggerType === "AzureBlob" && (
          <>
            <label className="block font-semibold mb-2">
              Upload File (JSON or Text):
            </label>
            <input
              type="file"
              accept=".json,.txt"
              onChange={(e) => {
                setFile(e.target.files[0]);
                setError("");
              }}
              className="mb-4"
            />
            <div className="flex justify-end space-x-2">
              <button
                onClick={handleBlobTrigger}
                className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
              >
                Trigger Blob Upload
              </button>
            </div>
          </>
        )}

        {/* SERVICE BUS TRIGGER */}
        {!loading && triggerType === "serviceBus" && (
          <>
            <label className="block font-semibold mb-2">
              Enter Queue Message:
            </label>
            <input
              type="text"
              value={queueMessage}
              onChange={(e) => {
                setQueueMessage(e.target.value);
                setError("");
              }}
              placeholder="Type your queue message here"
              className="w-full border p-2 rounded mb-4"
            />
            <div className="flex justify-end">
              <button
                onClick={handleServiceBusTrigger}
                className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
              >
                Trigger Service Bus
              </button>
            </div>
          </>
        )}

        {/* RESPONSE DISPLAY */}
        {httpResponse && (
          <div className="mt-6">
            <h5 className="text-lg font-semibold">HTTP Response</h5>
            <pre className="bg-gray-100 p-4 rounded text-sm overflow-x-auto">
              {JSON.stringify(httpResponse, null, 2)}
            </pre>
          </div>
        )}

        {/* GET ACTION DETAILS */}
        {httpResponse && !isTriggered && (
          <div className="flex justify-end mt-4">
            <button
              onClick={getActionDetails}
              className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded"
            >
              Get Action Details
            </button>
          </div>
        )}

        {/* ACTION DETAILS DISPLAY */}
        {isTriggered && details && (
          <div className="mt-6">
            <h5 className="text-lg font-semibold mb-2">Last Run Details</h5>
            <pre className="bg-gray-100 p-4 rounded text-sm">
              {JSON.stringify(details, null, 2)}
            </pre>

            {workflowSteps.length > 0 && (
              <div className="mt-4">
                <h5 className="text-lg font-semibold mb-2">Workflow Steps</h5>
                <table className="w-full text-sm border-collapse">
                  <thead className="bg-gray-200">
                    <tr>
                      <th className="p-2 border">Step Name</th>
                      <th className="p-2 border">Status</th>
                      <th className="p-2 border">Error Message</th>
                    </tr>
                  </thead>
                  <tbody>
                    {workflowSteps.map((step, idx) => (
                      <tr key={idx} className="hover:bg-gray-50">
                        <td className="p-2 border">{step.Name}</td>
                        <td className="p-2 border">{step.Status}</td>
                        <td className="p-2 border text-red-500">
                          {step.Error?.message || "-"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* CLOSE BUTTON */}
        <div className="flex justify-end mt-6">
          <button
            onClick={onClose}
            className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-2 px-4 rounded"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ManualTrigger;
