const API_URL = 'http://localhost:8080/api';

export const authHeader = () => {
    const token = localStorage.getItem('token');
    if (token) {
        return { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' };
    } else {
        return { 'Content-Type': 'application/json' };
    }
};

export const apiCall = async (endpoint, options = {}) => {
    const url = `${API_URL}${endpoint}`;
    const headers = { ...authHeader(), ...options.headers };
    
    const response = await fetch(url, { ...options, headers });
    
    if (!response.ok) {
        const errorText = await response.text();
        let errorMsg = 'API request failed';
        try {
            const errorObj = JSON.parse(errorText);
            errorMsg = errorObj.message || errorMsg;
        } catch {
            errorMsg = errorText || errorMsg;
        }
        throw new Error(errorMsg);
    }
    
    if (response.status === 204 || response.headers.get('content-length') === '0') {
        return null;
    }
    
    return response.json();
};
