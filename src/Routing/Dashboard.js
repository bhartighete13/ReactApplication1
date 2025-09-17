import React from 'react'

export const Dashboard = ({user}) => {
  return (
    <div>
        <h1>Welcome to User Dashboard</h1>
        <h3>Name : {user.fname}</h3>
        <h3>Email :{user.email}</h3>
    </div>
  )
}
