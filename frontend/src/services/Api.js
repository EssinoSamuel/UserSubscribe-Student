
const API_BASE_URL = 'http://localhost/UserSubscribe/backend/controllers';

// confuguration par defaut pour fetch
const defaultOtions = {
    Credentials: 'include', 
    headers: {
        'Content-Type': 'application/json'
    }

};

// Gestion des erreurs 

/**
 * Fonction pour gerer les erreurs API
 */

const handleResponse = async (response) => {
    const data = await response.json();

    if (!response.ok) {
        throw {
            status: response.status,
            message: data.message || 'Une erreur est survenue', 
            data: data
        }
    }
    
    return data;
}

// Authentification User

/**
 * Inscription d'un nouvel utilisateur
 */

