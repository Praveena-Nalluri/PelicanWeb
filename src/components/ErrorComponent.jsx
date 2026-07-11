import React from 'react';

const ErrorComponent = ({ errorMessage }) => {
  return (
    <div className="flex h-[500px]">
      <div className="m-auto bg-red-200 border border-red-500 text-red-700 px-4 py-2 rounded-md">
        {errorMessage}
      </div>
    </div>
  );
};

export default ErrorComponent;
