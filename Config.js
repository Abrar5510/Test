// Configuration for the Intent Bridge application
const Config = {
    // Base URL for API endpoints (replace with your actual backend URL)
    API_BASE_URL: 'https://your-backend-domain.com/api',
    
    // Default API structure
    DEFAULT_API: {
        name: '',
        url: '',
        key: '',
        status: 'inactive',
        lastUsed: null
    },
    
    // Toast notification defaults
    TOAST_DURATION: 3000,
    
    // Local storage keys
    STORAGE_KEYS: {
        APIS: 'intent_bridge_apis',
        USER: 'intent_bridge_user'
    }
};
