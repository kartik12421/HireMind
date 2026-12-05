import React from 'react'

function Dashboard({user, setUser}) {
  return (
    <div className='text-green-500'>{user.name}</div>
  )
}

export default Dashboard