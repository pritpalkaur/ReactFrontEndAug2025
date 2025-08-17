import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ApiData = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // GET request (existing)
  useEffect(() => {
    axios.get('http://localhost:3001/person')
      .then(response => {
        setData(response.data);
        setLoading(false);
      })
      .catch(error => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  // Function to send POST request
  const sendPostRequest = () => {
    axios.post('http://localhost:3001/person', {
      name: 'John Doe',
      age: 30
    })
    .then(response => {
      alert('Data posted successfully!');
      console.log(response.data);
    })
    .catch(error => {
      alert('Error posting data');
      console.error(error);
    });
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h1>API Data</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
      
      {/* Button to trigger POST request */}
      <button onClick={sendPostRequest}>Send POST Request</button>
    </div>
  );
};

export default ApiData;
