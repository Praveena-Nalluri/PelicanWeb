import React, { useEffect, useState } from 'react';
import { Modal, Box, Typography, Button, CircularProgress } from '@mui/material';
import { baseURL } from '../../config';

const AutoHttpTrigger = ({ onClose, triggeredworkflowname }) => {
  const [apiResponse, setApiResponse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApiData = async () => {
      try {
        const response = await fetch(
          `${baseURL}/LogicAppWorkflow/TriggerWithHttp?workflowName=${triggeredworkflowname}&triggerName=manual&payload_path=TestData%5Chttp_payload.json`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
          }
        );

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        setApiResponse(data);
      } catch (error) {
        console.error('Error fetching API data:', error);
        setApiResponse({ error: error.message });
      } finally {
        setLoading(false);
      }
    };

    fetchApiData();
  }, [triggeredworkflowname]);

  const renderApiResponse = () => {
    if (apiResponse?.error) {
      return (
        <Typography color="error" sx={{ mt: 2 }}>
          Error: {apiResponse.error}
        </Typography>
      );
    }

    if (apiResponse) {
      // Render the response as key-value pairs
      const formattedResponse = Object.entries(apiResponse).map(([key, value]) => (
        <Box key={key}>
          <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
            {key}:
          </Typography>
          <Typography variant="body2" sx={{ ml: 2 }}>
            {JSON.stringify(value, null, 2)}
          </Typography>
        </Box>
      ));

      return <Box sx={{ mt: 2 }}>{formattedResponse}</Box>;
    }

    return null;
  };

  return (
    <Modal open onClose={onClose}>
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 400,
          bgcolor: 'background.paper',
          boxShadow: 24,
          p: 4,
          borderRadius: 2,
        }}
      >
        <Typography variant="h6">
          {triggeredworkflowname} has been triggered and here is the response
        </Typography>

        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
            <CircularProgress />
          </Box>
        ) : (
          renderApiResponse()
        )}

        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
          <Button onClick={onClose} variant="contained" color="primary">
            Close
          </Button>
        </Box>
      </Box>
    </Modal>
  );
};

export default AutoHttpTrigger;
