import React, { useState, useEffect } from 'react';

// Added 'const' here
const App = () => { 
  // Added 'const' before the arrays
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fixed the URL to a valid endpoint
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        const json = await response.json();
        
        setData(json.slice(0, 5));
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h3>Fetched Posts:</h3>
      <ul>
        {data.map((post) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </div>
  );
};

export default App;
