import './App.css'
import Pages from './pages/Pages';
import Header from './components/Header';
import { useNavigate } from 'react-router-dom';
import { useContext, useEffect } from 'react';
import { LoginContext } from './context/LoginContext';


function App() {
   const navigate = useNavigate();
  const { isLoggedIn } = useContext(LoginContext);
  useEffect(() => {
    if(!isLoggedIn) {
      navigate('/login');
    } else {
      navigate('/');
    }
  }, [isLoggedIn]);

  return (
    <div className="app-container"> 
      <Pages />
    </div>
  )
}

export default App
