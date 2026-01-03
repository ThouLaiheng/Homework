import { useState, useEffect } from 'react';
import UserAPICard from './components/card/UserAPICard.jsx'; 
import './App.css'; 

const App = () => {
  const [users, setUsers] = useState([]); 
  const [filteredUsers, setFilteredUsers] = useState([]); 
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://dummyjson.com/users')
      .then((res) => res.json())
      .then((data) => {
        setUsers(data.users);
        setFilteredUsers(data.users); 
        setLoading(false);
      })
      .catch((err) => console.error("Error:", err));
  }, []);

  useEffect(() => {
    const results = users.filter((user) =>
      `${user.firstName} ${user.lastName}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    );
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFilteredUsers(results);
  }, [searchTerm, users]);

  const handleDetail = (user) => {
    alert(`Showing details for: ${user.firstName} ${user.lastName}`);
    console.log("Full User Data:", user);
  };

  return (
    <div className="container">
      <h1 className="title">User Search App</h1>

      {}
      <div className="searchWrapper">
        <input
          type="text"
          placeholder="Search by name..."
          className="searchInput"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {loading ? (
        <p>Loading Data...</p>
      ) : (
        <div className="grid">
          {filteredUsers.map((user) => (
            <UserAPICard 
              key={user.id} 
              data={user} 
              onDetail={handleDetail} 
            />
          ))}
        </div>
      )}
      
      {!loading && filteredUsers.length === 0 && (
        <p className="noResults">No users found.</p>
      )}
    </div>
  );
};

export default App;