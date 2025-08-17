import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ApiData = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [isEditing, setIsEditing] = useState(false);
   const [isAdding, setIsAdding] = useState(false);
  const [currentPerson, setCurrentPerson] = useState(null);
  const [formData, setFormData] = useState({ firstName: '', lastName: '', address: '' });

  // Fetch data function
  const fetchData = () => {
    axios.get('http://localhost:3001/person')
      .then(response => {
        setData(response.data);
        setLoading(false);
      })
      .catch(error => {
        setError(error.message);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleShowAddForm = () => {
  setFormData({ firstName: '', lastName: '', address: '' });
  setIsAdding(true); // control visibility of the form
  setIsEditing(false); // if you have editing mode, turn it off
};  
  // Handle input change in form
  const handleInputChange = (e) => {
    //alert(e.target.name)
    //alert(e.target.value)
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
    const handleAddInputChange = (e) => {
    // alert(e.target.name)
    // alert(e.target.value)
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
// Add new person
const handleAdd = () => {
  axios.post('http://localhost:3001/person', formData)
    .then(res => {
      alert('Person added successfully!');
      setIsAdding(false);
      fetchData(); // refresh data list
    })
    .catch(err => {
      alert('Error adding person');
      console.error(err);
    });
};

  // Start editing a person
  const handleEditClick = (person) => {
    setIsEditing(true);
    setCurrentPerson(person);
    setFormData({
      firstName: person.firstName,
      lastName: person.lastName,
      address: person.address,
    });
  };

    // Start editing a person
  const handleAddClick = (person) => {
    setIsAdding(true);
    setCurrentPerson(person);
    setFormData({
      firstName: person.firstName,
      lastName: person.lastName,
      address: person.address,
    });
  };
  // Update person
  const handleUpdate = () => {
    axios.put(`http://localhost:3001/person/${currentPerson.id}`, formData)
      .then(res => {
        alert('Update successful!');
        setIsEditing(false);
        fetchData();
      })
      .catch(err => {
        alert('Error updating');
        console.error(err);
      });
  };

  // Delete person
  const handleDelete = (personId) => {
    if (window.confirm('Are you sure you want to delete this person?')) {
      axios.delete(`http://localhost:3001/person/${personId}`)
        .then(res => {
          alert('Deleted successfully!');
          fetchData();
        })
        .catch(err => {
          alert('Error deleting');
          console.error(err);
        });
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h1>API Data</h1>
      {/* Render table */}
      <table border="1" cellPadding="10" cellSpacing="0">
        <thead>
          <tr>
            <th>ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Address</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map(person => (
            <tr key={person.id}>
              <td>{person.id}</td>
              <td>{person.firstName}</td>
              <td>{person.lastName}</td>
              <td>{person.address}</td>
              <td>
                <button onClick={() => handleAddClick(person)}>Add</button>
                <button onClick={() => handleEditClick(person)}>Edit</button>
                <button onClick={() => handleDelete(person.id)} style={{ marginLeft: "10px" }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Edit form */}
      {isEditing && (
        <div style={{ border: '1px solid black', padding: '10px', marginTop: '20px' }}>
          <h3>Edit Person</h3>
          <input
            name="firstName"
            value={formData.firstName}
            onChange={handleInputChange}
            placeholder="First Name"
          /><br />
          <input
            name="lastName"
            value={formData.lastName}
            onChange={handleInputChange}
            placeholder="Last Name"
          /><br />
          <input
            name="address"
            value={formData.address}
            onChange={handleInputChange}
            placeholder="Address"
          /><br />
          <button onClick={handleUpdate}>Update</button>
          <button onClick={() => setIsEditing(false)}>Cancel</button>
        </div>
      )}

       {/* { Add form} */}
     {isAdding && (
  <div style={{ border: '1px solid black', padding: '10px', marginTop: '20px' }}>
    <h3>Add Person</h3>
    <input
      name="firstName"
      value={formData.firstName}
      onChange={handleAddInputChange}
      placeholder="First Name"
    /><br />
    <input
      name="lastName"
      value={formData.lastName}
      onChange={handleAddInputChange}
      placeholder="Last Name"
    /><br />
    <input
      name="address"
      value={formData.address}
      onChange={handleAddInputChange}
      placeholder="Address"
    /><br />
    <button onClick={handleAdd}>Add</button>
    <button onClick={() => setIsAdding(false)}>Cancel</button>
  </div>
)}

    </div>
  );
};

export default ApiData;
