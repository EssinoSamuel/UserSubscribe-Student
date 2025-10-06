import React, { useEffect } from 'react'
import LoginForm from '../components/LoginForm'
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {

  const { Login } = useAuth()
  
  const navigate = useNavigate();

  // Si le user est deja connecte, rediriger selon le role
  useEffect(()=> {
    const verifierSession = async () => {
      try {
        const response = await checkSession();

        //Si deja connecte, rediriger selon le role
        if (response.authentificated) {
          if (response.user.role === 'admin') {
            navigate('/admin/dashboard')
          } else {
            navigate('/user/profile')
          }
        }
      } catch (error) {
        console.log('Non connecte')
      }
    } 

    verifierSession();
  }, [navigate])



  return (
    <div className='login-page'>
      <LoginForm/>
    </div>
  )
}

export default Login
