import React, { useContext } from 'react';

import usercontext  from '../context/usercontext'; 







function login() {

  const [username , setusername] = React.useState('');
  const [password , setpassword] = React.useState('');

  const { setuser } = useContext(usercontext);

const handleSubmit = (e) => {
        e.preventDefault()
        setuser({username, password})
    }

  return (
   <>  <div>
        <h2>Login</h2>
        <input type='text'
        value={username}
        onChange={(e) => setusername(e.target.value) }
        placeholder='username'  />
        {" "}
        <input type='text' 
        value={password}
        onChange={(e) => setpassword(e.target.value) }
        placeholder='password'  />
        <button onClick={handleSubmit}>Submit</button>
    </div>
    </>




  )
}

export default login