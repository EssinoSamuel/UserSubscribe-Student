import React, { useState, navigator } from 'react'
import {Key, Lock, Mail, User, UserPlus} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

//fonction du context


const RegisterForm = () => {

    const navigate = useNavigate();
    const { Register } = useAuth();
    
    const [formData, setFormData] = useState({
        nom: '',
        prenom: '',
        email: '',
        password: '',
        confirmPassword: '',
        invitationCode: ''
    });

    // Etat des interfaces
    const [showAdminOption, setShowAdminOption] = useState(false);
    const [message, setMessage] = useState({type: '', text: ''});
    const [loading, setLoading] = useState(false);

    //Gerer les changements dans le formulaire et des inputs
    const handleChange = (e) => {
        const {name, value} = e.target
        setFormData(prev =>({ 
            ...prev,
            [name] : value
        }))
    }

    //Gerer la validation des champs inputs du formulaire
    const validationFormulaire = () => {
        
        //verifier que tous les champs du formulaire sont requis
        if (!formData.nom || !formData.prenom || !formData.email || !formData.password || !formData.confirmPassword) {
            setMessage({
                type: 'error',
                text: 'Tous les champs sont obligatoires'
            });
            return false;
        }

        //Verifier le format de l'email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            setMessage({
                text: "Format d\'email n'est pas valide"
            });
            return false
        }

        //Verifier la longueur du mot de passe
        if (formData.password < 6) {
            setMessage({
                type: 'error',
                text: "Le mot de passe doit contenir au moins 6 caracteres"
            });
            return false
        }

        //Verifier la correspondance du mot de passe
        if (formData.password !== formData.confirmPassword) {
            setMessage({
                type: 'error',
                text: "Les mots de passe ne correspondent pas"
            });
            return false
        }

        return true

    }

    // Soumission du formulaire
    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage({type: '', text});

        //Validation du formulaire
        if (!validationFormulaire()) {
            return
        }

        setLoading(true);

        try {
            
            // Preparer les donnees a envoyer
            const userData = {
                nom: formData.nom,
                prenom: formData.prenom,
                email: formData.email,
                password: formData.password,
                invitationCode: formData.invitationCode
            }

            //Appel API a partir de service
            const response = await Register(userData)

            //Affichage du message de success
            setMessage({
                type: 'success',
                text: response.message
            });

            //Reinitialiser le formulaire apres l'envoit
            setFormData({
                nom: '',
                prenom: '',
                email: '',
                password: '',
                confirmPassword: '',
                invitationCode: '',
            });
            setShowAdminOption(false)

            //Rediriger vers la page de connexion
            setTimeout(()=>{
                navigate('/login');
            }, 2000);


        } catch (error) {
            setMessage({
                type: 'error',
                text: error.message || "Une erreur est survenu lors de l'inscription"
            })
        } finally {
            setLoading(false);
        }
    }


  return (
    <div className='min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4'>
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
            {/* En-tete */}
            <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 rounded-full mb-4">
                    <UserPlus className='w-8 h-8 text-indigo-500'/>
                </div>
                <h1 className="text-xl md:text-3xl font-bold text-gray-800">Inscription</h1>
                <p className="text-gray-600 mt-2">Creer votre compte maintenant</p>
            </div>

            {/* Message de retour qui s'affiche en haut du formulaire */}
            {message.text && (
                <div className={`mb-4 p-4 rounded-lg ${
                    message.type === 'success' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-700 border-red-200'
                    }`}>{message.text}
                </div>
            )}

            <form onSubmit={handleSubmit} className='space-y-4'>
                {/* section nom et prenomo */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="">
                    <label htmlFor="" className='block text-sm font-medium text-gray-700 mb-2'>Nom</label>
                    {/* div input */}
                    <div className="relative">
                        <User className='absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400'/>
                        <input type="text" 
                        name='nom' value={formData.nom} 
                        onChange={handleChange} required className='w-full pl-10 pr-4 py-3 border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition'
                        placeholder='Entrer votre nom'/>
                    </div>
                </div>
                <div className="">
                    <label htmlFor="" className='block text-sm font-medium text-gray-700 mb-2'>Prenom</label>
                    {/* div input prenom */}
                    <div className="relative">
                        <User className='absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400'/>
                        <input type="text" 
                        name='prenom' value={formData.prenom} 
                        onChange={handleChange} required className='w-full pl-10 pr-4 py-3 border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition'
                        placeholder='Entrer votre prenom'/>
                    </div>
                </div>
            </div>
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
                <label htmlFor="" className='block text-sm font-medium text-gray-700 mb-2'>Mot de pase</label>
                {/* div input */}
                <div className="relative">
                    <Lock className='absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400'/>
                    <input type="password" 
                    name='password' value={formData.password} 
                    onChange={handleChange} required 
                    className='w-full pl-10 pr-4 py-3 border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition'
                    placeholder='Entrer votre mot de passe'/>
                </div>
            </div>
            {/* Confirmer le mot de passe */}
            <div className="">
                <label htmlFor="" className='block text-sm font-medium text-gray-700 mb-2'>Confirmer</label>
                {/* div input */}
                <div className="relative">
                    <Lock className='absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400'/>
                    <input type="password" 
                    name='confirmPassword' value={formData.confirmPassword} 
                    onChange={handleChange} required className='w-full pl-10 pr-4 py-3 border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition'
                    placeholder='Confirmer votre mot de passe'/>
                </div>
            </div>
            {/* Option Admin */}
                <div className="border-t pt-4">
                    <button type='submit' onClick={()=>setShowAdminOption(!showAdminOption)} className='flex items-center text-sm text-indigo-600 hover:text-indigo-700 font-medium transition'>
                        <Key className='w-4 h-4 mr-2'/>
                        {setShowAdminOption ? 'Inscription normale' : 'Vous avez un code admin'}
                    </button>
                </div>
            {/* code d'invitation */}
            {showAdminOption && (
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                    <label htmlFor="" className='block text-sm font-medium text-gray-700 mb-2'>Code d'invitation
                    </label>
                    <div className="relative">
                        <Key className='w-5 h-5 left-3 top-1/2 translate-y-1/2 text-amber-600'/>
                        <input type="text" 
                                name='invitationCode'
                                value={formData.invitationCode}
                                onChange={handleChange}
                                className='w-full pl-10 pr-4 py-3 border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition'
                                placeholder='ADMIN2025XYZ'
                        />
                    </div>
                    <p className="text-xs text-gray-600 mt-2">Laissez vide pour une inscription normale</p>
                </div>
            )}

            {/* button de soumission */}
             <button type='submit' 
             className='w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl'
             >
                {loading ? 'Inscription en cours' : "S'incrire"}
             </button>

            {/* Lien vers la page connexion */}
            <p className="text-center text-gray-600 mt-6">
                Deja un compte ? {' '} <button
                 className="text-indigo-600 font-semibold hover:underline"
                //  onClick={navigate('/login')}
                 >
                    Se connecter
                 </button>
            </p>
            </form>
        </div>
      
    </div>
  )
}

export default RegisterForm
