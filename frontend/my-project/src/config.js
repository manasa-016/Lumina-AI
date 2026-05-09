/**
 * API Configuration
 * Centrally manages the backend URL with a fallback for deployment environments
 * where environment variables might not be correctly picked up.
 */

const getApiUrl = () => {
    const rawUrl = import.meta.env.VITE_API_URL;
    
    // Check if rawUrl is missing, or is the literal string "undefined" (common in Vercel/Vite mismatches)
    if (!rawUrl || rawUrl === 'undefined') {
        return 'https://fastapi-with-db-hmex.onrender.com';
    }
    
    return rawUrl;
};

export const API_BASE_URL = getApiUrl();
