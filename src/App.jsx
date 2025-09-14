import React, { useEffect, useState } from "react";
import { supabase } from "./createClient";

const App = () => {

  const [users, setUsers] = useState([])

  useEffect(() => {
    fetchUsers()
    fetchCars()
  }, [])

  async function fetchUsers() {
    const { data } = await supabase
      .from('users')
      .select('*')
      .limit(15)
    setUsers(data)
  }
  
  async function fetchCars() {
    const { data } = await supabase
      .from('car')
      .select('*')
      .limit(15)
    setUsers(data)
  }
  return (
    <div>
      <table>
        <thead>
          <tr>
            <th>Id</th>
            <th>First name</th>
            <th>Last name</th>
            <th>Email</th>
            <th>Company</th>
            <th>Gender</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) =>
            <tr>
              <td>{user.id}</td>
              <td>{user.first_name}</td>
              <td>{user.last_name}</td>
              <td>{user.email}</td>
              <td>{user.company}</td>
              <td>{user.gender}</td>
            </tr>
          )}
        </tbody>
      </table>
      <table>
        <thead>
          <tr>
            <th>Id</th>
            <th>First name</th>
            <th>Last name</th>
            <th>Email</th>
            <th>Company</th>
            <th>Gender</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) =>
            <tr>
              <td>{user.id}</td>
              <td>{user.first_name}</td>
              <td>{user.last_name}</td>
              <td>{user.email}</td>
              <td>{user.company}</td>
              <td>{user.gender}</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

export default App;