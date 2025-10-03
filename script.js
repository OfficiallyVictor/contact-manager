        // DOM Elements
        const contactForm = document.getElementById('contact-form');
        const contactList = document.getElementById('contact-list');
        const searchInput = document.getElementById('search');
        const submitBtn = document.getElementById('submit-btn');
        const cancelBtn = document.getElementById('cancel-btn');
        const formTitle = document.getElementById('form-title');
        const contactIdInput = document.getElementById('contact-id');
        const deleteModal = document.getElementById('delete-modal');
        const closeDeleteModal = document.getElementById('close-delete-modal');
        const cancelDelete = document.getElementById('cancel-delete');
        const confirmDelete = document.getElementById('confirm-delete');
        const notification = document.getElementById('notification');

        // State
        let contacts = JSON.parse(localStorage.getItem('contacts')) || [];
        let editingContactId = null;
        let deletingContactId = null;

        // Initialize the app
        function init() {
            renderContacts();
            setupEventListeners();
        }

        // Set up event listeners
        function setupEventListeners() {
            contactForm.addEventListener('submit', handleFormSubmit);
            searchInput.addEventListener('input', handleSearch);
            cancelBtn.addEventListener('click', resetForm);
            closeDeleteModal.addEventListener('click', closeModal);
            cancelDelete.addEventListener('click', closeModal);
            confirmDelete.addEventListener('click', handleDelete);
        }

        // Handle form submission
        function handleFormSubmit(e) {
            e.preventDefault();
            
            const contactData = {
                id: contactIdInput.value || Date.now().toString(),
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                address: document.getElementById('address').value
            };

            if (editingContactId) {
                // Update existing contact
                const index = contacts.findIndex(contact => contact.id === editingContactId);
                if (index !== -1) {
                    contacts[index] = contactData;
                    showNotification('Contact updated successfully!', 'success');
                }
            } else {
                // Add new contact
                contacts.push(contactData);
                showNotification('Contact added successfully!', 'success');
            }

            saveContacts();
            renderContacts();
            resetForm();
        }

        // Render contacts to the DOM
        function renderContacts(filteredContacts = null) {
            const contactsToRender = filteredContacts || contacts;
            
            if (contactsToRender.length === 0) {
                contactList.innerHTML = `
                    <div class="empty-state">
                        <i>📇</i>
                        <h3>No contacts found</h3>
                        <p>Add your first contact using the form on the left</p>
                    </div>
                `;
                return;
            }

            contactList.innerHTML = contactsToRender.map(contact => `
                <div class="contact-card">
                    <div class="contact-name">${contact.name}</div>
                    <div class="contact-info">
                        <div><i>📧</i> ${contact.email}</div>
                        <div><i>📞</i> ${contact.phone}</div>
                        ${contact.address ? `<div><i>🏠</i> ${contact.address}</div>` : ''}
                    </div>
                    <div class="contact-actions">
                        <button class="btn btn-edit" onclick="editContact('${contact.id}')">Edit</button>
                        <button class="btn btn-danger" onclick="openDeleteModal('${contact.id}')">Delete</button>
                    </div>
                </div>
            `).join('');
        }

        // Edit contact
        function editContact(id) {
            const contact = contacts.find(contact => contact.id === id);
            if (!contact) return;

            document.getElementById('name').value = contact.name;
            document.getElementById('email').value = contact.email;
            document.getElementById('phone').value = contact.phone;
            document.getElementById('address').value = contact.address || '';
            contactIdInput.value = contact.id;
            
            editingContactId = id;
            formTitle.textContent = 'Edit Contact';
            submitBtn.textContent = 'Update Contact';
            cancelBtn.style.display = 'inline-block';
            
            // Scroll to form
            document.querySelector('.form-section').scrollIntoView({ behavior: 'smooth' });
        }

        // Open delete confirmation modal
        function openDeleteModal(id) {
            deletingContactId = id;
            deleteModal.style.display = 'flex';
        }

        // Close modal
        function closeModal() {
            deleteModal.style.display = 'none';
            deletingContactId = null;
        }

        // Handle delete confirmation
        function handleDelete() {
            if (!deletingContactId) return;
            
            contacts = contacts.filter(contact => contact.id !== deletingContactId);
            saveContacts();
            renderContacts();
            closeModal();
            showNotification('Contact deleted successfully!', 'success');
        }

        // Reset form
        function resetForm() {
            contactForm.reset();
            contactIdInput.value = '';
            editingContactId = null;
            formTitle.textContent = 'Add New Contact';
            submitBtn.textContent = 'Add Contact';
            cancelBtn.style.display = 'none';
        }

        // Handle search
        function handleSearch() {
            const searchTerm = searchInput.value.toLowerCase();
            if (!searchTerm) {
                renderContacts();
                return;
            }

            const filteredContacts = contacts.filter(contact => 
                contact.name.toLowerCase().includes(searchTerm) ||
                contact.email.toLowerCase().includes(searchTerm) ||
                contact.phone.includes(searchTerm)
            );
            
            renderContacts(filteredContacts);
        }

        // Save contacts to localStorage
        function saveContacts() {
            localStorage.setItem('contacts', JSON.stringify(contacts));
        }

        // Show notification
        function showNotification(message, type) {
            notification.textContent = message;
            notification.className = `notification ${type} show`;
            
            setTimeout(() => {
                notification.classList.remove('show');
            }, 3000);
        }

        // Initialize the app
        init();