import React, { useEffect } from 'react'
import RegisterForm from '../components/RegisterForm'
import { Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';


const Register = () => {

  const navigate = useNavigate();

  useEffect(() => {
    const verifierSession = async () => {
      try {
        const response = await checkSession();

        // Si le user est deja connecte, rediriger selon le role
        if (response.authentificated) {
          if (response.user.role === 'admin') {
            navigate('/admin/dashboard');
          } else {
            navigate('/user/profile');
          }
        }
      } catch (error) {
        // Pas connecte, on reste sur la page d'inscription
        console.log('Non connecte');
      }
    }

    verifierSession()
  }, [navigate])



  return (
    <div className='register-page'>
      <RegisterForm/>
    </div>
  )
}

export default Register
