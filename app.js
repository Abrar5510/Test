// Main application entry point
document.addEventListener('DOMContentLoaded', () => {
    // Initialize the application
    const uiController = new UIController(apiService);
    uiController.init();
    
    // Expose to global scope for debugging if needed
    window.app = {
        uiController,
        apiService,
        Config
    };
    
    console.log('Intent Bridge application initialized');
});