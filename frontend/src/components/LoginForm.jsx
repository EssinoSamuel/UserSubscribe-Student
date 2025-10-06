import { Eye, EyeOff, Lock, Mail, UserPlus } from 'lucide-react';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; 


const LoginForm = () => {

    const { Login } = useAuth();
    const navigate = useNavigate();

    //Etat du formulaire 
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    // Etat des interfaces
    const [showPassword, setShowPassword] = useState(false)
    const [message, setMessage] = useState({type: '' , text: ''});
    const [loading, setLoading] = useState(false);

    // const navigate = useNavigate()

    //Gerer les changements dans le formulaire et des inputs
    const handleChange = (e) => {
        const {name, value} = e.target
        setFormData(prev => ({
            ...prev,
            [name] : value
        }))
    }

    //Gerer la validation des champs inputs du formulaire
    const validationFormulaire = () => {
        //verifier que tous les champs du formulaire sont requis
        if (!formData.email || !formData.password) {
            setMessage({
                type: 'error',
                text: "Veuillez remplis tous les champs "
            });
            return false
        }

        //Verifier le format de l'email
        const emailRegex =  /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email) ) {
            setFormData({
                type: 'error',
                text: 'Format d\'email invalide'
            });
            return false
        }

        return true;
    }

    // Soumission du formulaire
    const handleSubmit = async(e) => {
        e.preventDefault();

        setMessage({type:'', text:''});

        //Validation
        if (!validationFormulaire()) {
            return;
        }

        setLoading(true);

        try {
            
            const response = await Login(formData.email, formData.password);
            
            //message de success
            setMessage({type:'success', text: response.message});

            // Sauvegarde les donnee utilisateur
            localStorage.setItem('user', JSON.stringify(response.user));

            //Redirection selon le role
           setTimeout(()=> {
                if (response.message.user === 'admin') {
                    navigate('/admin/dashboard');
                } else {
                    navigate('user/profile');
                }
           }, 1000);


        } catch (error) {
            setMessage({
                type: 'error',
                text: 'une erreur est survenu lors de la connexion'
            });
        } finally {
            setLoading(false)
        }
    }
  
    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    }


  return (
    <div className='min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4'>
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
            {/* En-tete */}
            <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 rounded-full mb-4">
                    <UserPlus className='w-8 h-8 text-indigo-500'/>
                </div>
                <h1 className="text-xl md:text-3xl font-bold text-gray-800">Se connecter</h1>
                <p className="text-gray-600 mt-2">Connectez-vous maintenant a votre compte </p>
            </div>

            {/* Message de retour qui s'affiche en haut du formulaire */}
            {message.text && (
                <div className={`mb-4 p-4 rounded-lg ${
                    message.type === 'success' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-700 border-red-200'
                    }`}>{message.text}
                </div>
            )}

            <form onSubmit={handleSubmit} className='space-y-4'>
           
            {/* Email */}
            <div className="">
                <label htmlFor="" className='block text-sm font-medium text-gray-700 mb-2'>Email</label>
                {/* div input */}
                <div className="relative">
                    <Mail className='absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400'/>
                    <input type="email" 
                    name='email' value={formData.email} 
                    onChange={handleChange} required className='w-full pl-10 pr-4 py-3 border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition'
                    placeholder='Entrer votre email'/>
                </div>
            </div>
            {/* mot de passe */}
            <div className="">
               
                <div className="flex justify-between items-center mb-2">
                    <label htmlFor="" className='block text-sm font-medium text-gray-700 mb-2'>
                        Mot de passe
                    </label>
                    <button type='button'
                        className="block text-xs font-purple-600 hover:underline text-gray-700"
                        onClick={()=> navigate('/forgot-password')}
                    >
                        Mot de passe oublie ?
                    </button>
                </div>

                <div className="relative">
                    <Lock className='absolute left-3 top-1/4 -translate-y-1/2 w-5 h-5 text-gray-400'/>
                    <input type={showPassword ? 'text' : "password"} 
                        name='password' value={formData.password} 
                        onChange={handleChange} required 
                        className='w-full pl-10 pr-12 py-3 border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition'
                        placeholder='..............'
                        autoComplete='current-password'
                    />
                    <button type='button'
                        onClick={togglePasswordVisibility}
                        className="absolute right-3 top-1/4 -translate-y-1/2 text-gray-600 transition"
                     >
                        {
                            showPassword ? (
                                <EyeOff className='w-5 h-5'/>
                            ) : (
                                <Eye className='w-5 h-5'/>
                            )
                        }
                     </button>

                      {/* button de soumission */}
                        <button 
                        type='submit' 
                        disabled={loading}
                        className='w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl mt-6'
                        >
                            {loading ? 'Connexion en cours' : "Se connecter"}
                        </button>
                </div>
            </div>
           
           

            {/* Lien vers la page connexion */}
            <p className="text-center text-gray-600 mt-6">
                n'avez vous pas un compte ? {' '} <button
                 className="text-indigo-600 font-semibold hover:underline"
                //  onClick={navigate('/login')}
                 >
                    S'inscrire
                 </button>
            </p>
            </form>
        </div>
      
    </div>
  )
}

export default LoginForm
