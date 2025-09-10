// API Service for handling all backend communications
class APIService {
    constructor(baseURL) {
        this.baseURL = baseURL;
    }
    
    // Get all APIs
    async getAPIs() {
        try {
            // In a real implementation, this would fetch from your backend
            // const response = await fetch(`${this.baseURL}/apis`);
            // if (!response.ok) throw new Error('Failed to fetch APIs');
            // return await response.json();
            
            // For demo purposes, we'll use mock data but structure it for real API integration
            // Check if we have APIs in localStorage first
            const storedAPIs = localStorage.getItem(Config.STORAGE_KEYS.APIS);
            if (storedAPIs) {
                return JSON.parse(storedAPIs);
            }
            
            // Return mock data if nothing in storage
            return [
                {
                    id: 1,
                    name: "OpenWeatherMap",
                    url: "https://openweathermap.org",
                    key: "owm_1234567890",
                    status: "active",
                    lastUsed: new Date().toISOString()
                },
                {
                    id: 2,
                    name: "Stripe",
                    url: "https://stripe.com",
                    key: "sk_test_1234567890",
                    status: "active",
                    lastUsed: new Date(Date.now() - 86400000).toISOString()
                },
                {
                    id: 3,
                    name: "Twitter API",
                    url: "https://developer.twitter.com",
                    key: "tw_1234567890",
                    status: "inactive",
                    lastUsed: new Date(Date.now() - 432000000).toISOString()
                }
            ];
        } catch (error) {
            console.error('Error fetching APIs:', error);
            throw error;
        }
    }
    
    // Add a new API
    async addAPI(apiData) {
        try {
            // In a real implementation, this would POST to your backend
            // const response = await fetch(`${this.baseURL}/apis`, {
            //     method: 'POST',
            //     headers: {
            //         'Content-Type': 'application/json',
            //     },
            //     body: JSON.stringify(apiData)
            // });
            // 
            // if (!response.ok) throw new Error('Failed to add API');
            // return await response.json();
            
            // For demo purposes, we'll simulate a successful API call
            const newAPI = {
                id: Date.now(),
                ...apiData,
                status: "active",
                lastUsed: new Date().toISOString()
            };
            
            // Get existing APIs from localStorage
            const existingAPIs = await this.getAPIs();
            const updatedAPIs = [...existingAPIs, newAPI];
            
            // Save to localStorage
            localStorage.setItem(Config.STORAGE_KEYS.APIS, JSON.stringify(updatedAPIs));
            
            return newAPI;
        } catch (error) {
            console.error('Error adding API:', error);
            throw error;
        }
    }
    
    // Update an API
    async updateAPI(id, apiData) {
        try {
            // In a real implementation, this would PUT to your backend
            // const response = await fetch(`${this.baseURL}/apis/${id}`, {
            //     method: 'PUT',
            //     headers: {
            //         'Content-Type': 'application/json',
            //     },
            //     body: JSON.stringify(apiData)
            // });
            // 
            // if (!response.ok) throw new Error('Failed to update API');
            // return await response.json();
            
            // For demo purposes, we'll update localStorage
            const existingAPIs = await this.getAPIs();
            const index = existingAPIs.findIndex(api => api.id === id);
            
            if (index === -1) throw new Error('API not found');
            
            existingAPIs[index] = { ...existingAPIs[index], ...apiData };
            localStorage.setItem(Config.STORAGE_KEYS.APIS, JSON.stringify(existingAPIs));
            
            return existingAPIs[index];
        } catch (error) {
            console.error('Error updating API:', error);
            throw error;
        }
    }
    
    // Delete an API
    async deleteAPI(id) {
        try {
            // In a real implementation, this would DELETE to your backend
            // const response = await fetch(`${this.baseURL}/apis/${id}`, {
            //     method: 'DELETE'
            // });
            // 
            // if (!response.ok) throw new Error('Failed to delete API');
            // return await response.json();
            
            // For demo purposes, we'll update localStorage
            const existingAPIs = await this.getAPIs();
            const updatedAPIs = existingAPIs.filter(api => api.id !== id);
            
            localStorage.setItem(Config.STORAGE_KEYS.APIS, JSON.stringify(updatedAPIs));
            
            return { success: true };
        } catch (error) {
            console.error('Error deleting API:', error);
            throw error;
        }
    }
    
    // Test an API connection
    async testAPI(id) {
        try {
            // In a real implementation, this would call your backend test endpoint
            // const response = await fetch(`${this.baseURL}/apis/${id}/test`);
            // if (!response.ok) throw new Error('Failed to test API');
            // return await response.json();
            
            // Simulate API test with random success/failure
            const success = Math.random() > 0.3;
            
            return { 
                success,
                message: success ? 'API test successful!' : 'API test failed. Please check your configuration.'
            };
        } catch (error) {
            console.error('Error testing API:', error);
            throw error;
        }
    }
}

// Create a singleton instance
const apiService = new APIService(Config.API_BASE_URL);