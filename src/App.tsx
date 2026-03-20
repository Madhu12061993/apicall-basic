import React, { useState } from 'react';
import logo from './logo.svg';
import './App.css';

function App() {
const [posts , setposts] = useState([]);

  const makeAPICall = async() => {
    const url = 'https://jsonplaceholder.typicode.com/posts';
    const respnse = await fetch(url);
    const body = await respnse.json();
setposts( body);
  }
  return (
    <div className="App">
      <h1>MADHUBALA</h1>
      <button onClick={makeAPICall}>Make API Call</button>
{
  posts.map((post) => {
    return (
      <div key={post['id']}>
        <h3>{post['id']}</h3>
        <h3>{post['title']}</h3>
      </div>
    )
  })
}
      </div>
  );
}

export default App;