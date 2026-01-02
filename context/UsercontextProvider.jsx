import React from 'react';

import usercontext from './usercontext';



function UsercontextProvider({children}) {

  const [user , setuser] = React.useState(null);
  return (
   <usercontext.Provider value={{user,setuser}} >
    {children}
   </usercontext.Provider>
  )
}

export default UsercontextProvider