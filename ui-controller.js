// UI Controller for handling all UI interactions
class UIController {
    constructor(apiService) {
        this.apiService = apiService;
        this.currentAPIs = [];
    }
    
    // Initialize the UI
    init() {
        this.bindEvents();
        this.loadAPIs();
    }
    
    // Bind all UI events
    bindEvents() {
        // Modal functionality
        const addApiBtn = document.getElementById('add-api-btn');
        const addApiModal = document.getElementById('add-api-modal');
        const cancelBtn = document.getElementById('cancel-btn');
        const modalClose = document.querySelector('.modal-close');
        const saveApiBtn = document.getElementById('save-api-btn');
        
        addApiBtn.addEventListener('click', () => {
            addApiModal.style.display = 'flex';
            // Clear form fields when opening modal
            document.getElementById('api-name').value = '';
            document.getElementById('api-url').value = '';
            document.getElementById('api-key').value = '';
        });
        
        const closeModal = () => {
            addApiModal.style.display = 'none';
        };
        
        cancelBtn.addEventListener('click', closeModal);
        modalClose.addEventListener('click', closeModal);
        
        saveApiBtn.addEventListener('click', () => {
            this.saveAPI();
        });
        
        // Close modal when clicking outside the modal content
        addApiModal.addEventListener('click', (e) => {
            if (e.target === addApiModal) {
                closeModal();
            }
        });
    }
    
    // Load APIs from the service and render them
    async loadAPIs() {
        try {
            this.currentAPIs = await this.apiService.getAPIs();
            this.renderAPIs(this.currentAPIs);
            this.updateStats(this.currentAPIs);
        } catch (error) {
            this.showToast('Error loading APIs: ' + error.message, 'error');
        } finally {
            // renderAPIs() already clears it on success
            document.getElementById('loading-spinner')?.remove();
        }
    }
    
    // Render APIs to the UI
    renderAPIs(apis) {
        const container = document.getElementById('api-cards-container');
        
        // Clear loading spinner
        container.innerHTML = '';
        
        if (apis.length === 0) {
            container.innerHTML = `
                <div class="empty-state" style="text-align: center; padding: 2rem; grid-column: 1 / -1;">
                    <i class="fas fa-plug" style="font-size: 3rem; color: var(--gray); margin-bottom: 1rem;"></i>
                    <h3>No APIs Connected</h3>
                    <p>Click the "Add New API" button to get started</p>
                </div>
            `;
            return;
        }
        
        // Values are user input restored from localStorage, so escape before using innerHTML
        const escapeHTML = (value) => String(value).replace(/[&<>"']/g,
            c => `&#${c.charCodeAt(0)};`);

        apis.forEach(api => {
            const card = document.createElement('div');
            card.className = 'api-card';
            card.innerHTML = `
                <div class="api-card-header">
                    <div class="api-name">${escapeHTML(api.name)}</div>
                    <div class="api-status status-${api.status}">${api.status.charAt(0).toUpperCase() + api.status.slice(1)}</div>
                </div>
                <div class="api-card-body">
                    <div class="api-detail">
                        <div class="api-detail-label">Website:</div>
                        <div>${escapeHTML(api.url)}</div>
                    </div>
                    <div class="api-detail">
                        <div class="api-detail-label">Key:</div>
                        <div>••••••••${escapeHTML(api.key.slice(-4))}</div>
                    </div>
                    <div class="api-detail">
                        <div class="api-detail-label">Last Used:</div>
                        <div>${this.formatDate(api.lastUsed)}</div>
                    </div>
                </div>
                <div class="api-card-actions">
                    <button class="btn-icon" data-action="edit" data-id="${api.id}">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-icon" data-action="delete" data-id="${api.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                    <button class="btn-icon" data-action="test" data-id="${api.id}">
                        <i class="fas fa-play"></i>
                    </button>
                </div>
            `;
            container.appendChild(card);
        });
        
        // Add event listeners to action buttons
        this.bindAPIActions();
    }
    
    // Bind actions to API cards
    bindAPIActions() {
        const container = document.getElementById('api-cards-container');
        
        container.querySelectorAll('[data-action="delete"]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.currentTarget.getAttribute('data-id'));
                this.deleteAPI(id);
            });
        });
        
        container.querySelectorAll('[data-action="edit"]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.currentTarget.getAttribute('data-id'));
                this.editAPI(id);
            });
        });
        
        container.querySelectorAll('[data-action="test"]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.currentTarget.getAttribute('data-id'));
                this.testAPI(id);
            });
        });
    }
    
    // Update statistics cards
    updateStats(apis) {
        document.getElementById('connected-apis').textContent = apis.length;
        document.getElementById('active-integrations').textContent = apis.filter(api => api.status === 'active').length;
        
        // Simulate monthly calls (in a real app, this would come from the backend)
        const monthlyCalls = apis.reduce((total, api) => {
            return total + (api.status === 'active' ? Math.floor(Math.random() * 1000) : 0);
        }, 0);
        document.getElementById('month-calls').textContent = monthlyCalls.toLocaleString();
    }
    
    // Save a new API
    async saveAPI() {
        const name = document.getElementById('api-name').value.trim();
        const url = document.getElementById('api-url').value.trim();
        const key = document.getElementById('api-key').value.trim();
        
        // Validate inputs
        if (!name || !url || !key) {
            this.showToast('Please fill in all fields', 'error');
            return;
        }
        
        try {
            const newAPI = await this.apiService.addAPI({ name, url, key });
            this.showToast('API added successfully!', 'success');
            document.getElementById('add-api-modal').style.display = 'none';
            
            // Reload the APIs list
            this.loadAPIs();
        } catch (error) {
            this.showToast('Error: ' + error.message, 'error');
        }
    }
    
    // Delete an API
    async deleteAPI(id) {
        if (!confirm('Are you sure you want to delete this API?')) {
            return;
        }
        
        try {
            await this.apiService.deleteAPI(id);
            this.showToast('API deleted successfully', 'success');
            
            // Reload the APIs list
            this.loadAPIs();
        } catch (error) {
            this.showToast('Error: ' + error.message, 'error');
        }
    }
    
    // Edit an API (placeholder for future implementation)
    editAPI(id) {
        this.showToast('Edit functionality coming soon!', 'success');
        // In a real implementation, this would open an edit modal
        // with the API data pre-filled
    }
    
    // Test an API connection
    async testAPI(id) {
        try {
            this.showToast('Testing API connection...', 'success');
            
            const result = await this.apiService.testAPI(id);
            
            if (result.success) {
                this.showToast('API test successful!', 'success');
            } else {
                this.showToast('API test failed. Please check your configuration.', 'error');
            }
        } catch (error) {
            this.showToast('Error testing API: ' + error.message, 'error');
        }
    }
    
    // Format date for display
    formatDate(dateString) {
        const date = new Date(dateString);
        const now = new Date();
        const diffTime = Math.abs(now - date);
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays === 0) {
            return 'Today, ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        } else if (diffDays === 1) {
            return 'Yesterday, ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        } else {
            return `${diffDays} days ago`;
        }
    }
    
    // Show toast notification
    showToast(message, type = 'success') {
        const toast = document.getElementById('toast');
        const toastMessage = document.getElementById('toast-message');
        const toastIcon = document.getElementById('toast-icon');
        
        toastMessage.textContent = message;
        
        // Update icon based on type
        if (type === 'success') {
            toastIcon.className = 'fas fa-check-circle';
        } else {
            toastIcon.className = 'fas fa-exclamation-circle';
        }
        
        toast.className = `toast ${type} show`;
        
        setTimeout(() => {
            toast.className = 'toast';
        }, Config.TOAST_DURATION);
    }
}