import React, { useState } from 'react'
import axios from 'axios'
import Card from './components/Card'
const App = () => {
  const [users, setUsers] = useState([])
  let rdmUser = async () => {
    let response = await axios.get('https://jsonplaceholder.typicode.com/users')
    setUsers(response.data)
    console.log(users);

  }
  return (
    <div >
      <button onClick={rdmUser}>Create User</button>
      <h2>Create 10 Random User Card using API</h2>

      <div className="card-list">
        {users.map(function (user, idx) {
          return <Card key={idx} user={user} />
        })}


      </div>
    </div>
  )
}

export default App