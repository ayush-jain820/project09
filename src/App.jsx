import './App.css'
import UsercontextProvider from '../context/UsercontextProvider';
import Profile from '../components/profile';
import Login from '../components/login';



function App() {
 

  return (
    <>
      <UsercontextProvider>
      <h1>React with Chai and share is important</h1>
      <Login />
      < Profile />
    </UsercontextProvider>
    </>
  );
}

export default App
