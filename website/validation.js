/**
 * TrackFlow Application Form Validation
 * Complete real-time validation with error messages and visual feedback
 */

class FormValidator {
    constructor(formId) {
        this.form = document.getElementById(formId);
        this.errors = {};
        this.init();
    }

    init() {
        if (!this.form) return;
        
        // Form submission
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        
        // Real-time validation on input fields
        this.form.querySelectorAll('input[required], select[required], textarea[required]').forEach(field => {
            field.addEventListener('blur', (e) => this.validateField(e.target));
            field.addEventListener('change', (e) => this.validateField(e.target));
            
            // Real-time validation for text inputs
            if (field.type === 'text' || field.type === 'email' || field.type === 'tel' || field.type === 'number') {
                field.addEventListener('input', (e) => {
                    // Debounce validation
                    clearTimeout(field.validationTimeout);
                    field.validationTimeout = setTimeout(() => this.validateField(field), 300);
                });
            }
        });
        
        // Validate checkboxes group
        const checkboxGroups = ['operationCountries', 'servicesNeeded'];
        checkboxGroups.forEach(groupName => {
            const checkboxes = this.form.querySelectorAll(`input[name="${groupName}"]`);
            checkboxes.forEach(checkbox => {
                checkbox.addEventListener('change', () => this.validateCheckboxGroup(groupName));
            });
        });
        
        // Reset form state
        this.form.addEventListener('reset', () => this.clearAllErrors());
    }

    handleSubmit(e) {
        e.preventDefault();
        
        // Validate all fields
        this.validateAllFields();
        
        if (Object.keys(this.errors).length === 0) {
            this.showSuccessMessage();
            this.form.style.display = 'none';
        } else {
            this.scrollToFirstError();
        }
    }

    validateAllFields() {
        this.errors = {};
        
        // Validate required text fields
        const textFields = [
            { name: 'companyName', label: 'Nombre de la empresa', rules: ['required', 'minLength:3'] },
            { name: 'industrySector', label: 'Sector', rules: ['required'] },
            { name: 'annualTurnover', label: 'Facturación anual', rules: ['required', 'minValue:1'] },
            { name: 'numEmployees', label: 'Número de empleados', rules: ['required', 'minValue:1'] },
            { name: 'fullName', label: 'Nombre completo', rules: ['required', 'minLength:3'] },
            { name: 'email', label: 'Email', rules: ['required', 'email'] },
            { name: 'phone', label: 'Teléfono', rules: ['required', 'phone'] },
            { name: 'position', label: 'Puesto', rules: ['required', 'minLength:2'] },
            { name: 'monthlyVolume', label: 'Volumen mensual', rules: ['required'] },
            { name: 'challenges', label: 'Retos y expectativas', rules: ['required', 'minLength:10'] },
            { name: 'terms', label: 'Términos y condiciones', rules: ['required'] }
        ];
        
        textFields.forEach(field => {
            const element = this.form.querySelector(`[name="${field.name}"]`);
            if (element) {
                this.validateField(element);
            }
        });
        
        // Validate checkbox groups
        this.validateCheckboxGroup('operationCountries');
        this.validateCheckboxGroup('servicesNeeded');
    }

    validateField(field) {
        const fieldName = field.name;
        const value = field.value.trim();
        const errors = [];
        
        // Skip disabled fields
        if (field.disabled) return;
        
        // Required validation
        if (field.required && !value) {
            errors.push(`${this.getFieldLabel(fieldName)} es obligatorio`);
        }
        
        if (value) {
            // Field-specific validations
            switch (fieldName) {
                case 'companyName':
                    if (value.length < 3) errors.push('El nombre debe tener al menos 3 caracteres');
                    break;
                    
                case 'email':
                    if (!this.isValidEmail(value)) errors.push('Ingresa un email válido');
                    break;
                    
                case 'phone':
                    if (!this.isValidPhone(value)) errors.push('Ingresa un teléfono válido');
                    break;
                    
                case 'fullName':
                    if (value.length < 3) errors.push('El nombre debe tener al menos 3 caracteres');
                    if (!this.isValidName(value)) errors.push('El nombre no puede contener números o caracteres especiales');
                    break;
                    
                case 'position':
                    if (value.length < 2) errors.push('El puesto debe tener al menos 2 caracteres');
                    break;
                    
                case 'annualTurnover':
                case 'numEmployees':
                    if (isNaN(value) || value <= 0) errors.push('Debe ser un número positivo');
                    break;
                    
                case 'challenges':
                    if (value.length < 10) errors.push('Por favor, proporciona más detalles (mínimo 10 caracteres)');
                    if (value.length > 1000) errors.push('El texto es muy largo (máximo 1000 caracteres)');
                    break;
                    
                case 'currentSolution':
                    if (value.length > 1000) errors.push('El texto es muy largo (máximo 1000 caracteres)');
                    break;
                    
                case 'terms':
                    if (!field.checked) errors.push('Debes aceptar los términos y condiciones');
                    break;
            }
        }
        
        // Update error state
        this.updateFieldError(fieldName, errors);
        return errors.length === 0;
    }

    validateCheckboxGroup(groupName) {
        const checkboxes = this.form.querySelectorAll(`input[name="${groupName}"]`);
        const isChecked = Array.from(checkboxes).some(cb => cb.checked);
        const errors = [];
        
        // Only validate if the field is marked as required
        const firstCheckbox = checkboxes[0];
        if (firstCheckbox && firstCheckbox.required && !isChecked) {
            const label = groupName === 'operationCountries' 
                ? 'Países de operación' 
                : 'Servicios requeridos';
            errors.push(`Selecciona al menos una opción de ${label}`);
        }
        
        this.updateFieldError(groupName, errors);
        return errors.length === 0;
    }

    updateFieldError(fieldName, errors) {
        const errorElement = document.getElementById(`${fieldName}Error`);
        const fieldElement = this.form.querySelector(`[name="${fieldName}"]`);
        
        if (!errorElement || !fieldElement) return;
        
        // Store errors
        if (errors.length > 0) {
            this.errors[fieldName] = errors;
        } else {
            delete this.errors[fieldName];
        }
        
        // Update visual feedback
        if (errors.length > 0) {
            errorElement.textContent = errors[0];
            errorElement.classList.remove('hidden');
            
            if (fieldElement.type === 'checkbox' || fieldElement.type === 'radio') {
                // For checkboxes, style the fieldset
                const fieldset = fieldElement.closest('fieldset');
                if (fieldset) fieldset.classList.add('border-red-500', 'bg-red-50');
            } else {
                fieldElement.classList.add('input-error');
                fieldElement.classList.remove('input-success');
            }
        } else {
            errorElement.classList.add('hidden');
            
            if (fieldElement.type === 'checkbox' || fieldElement.type === 'radio') {
                const fieldset = fieldElement.closest('fieldset');
                if (fieldset) {
                    fieldset.classList.remove('border-red-500', 'bg-red-50');
                    if (fieldElement.checked) fieldset.classList.add('border-green-500', 'bg-green-50');
                }
            } else {
                fieldElement.classList.remove('input-error');
                if (fieldElement.value.trim()) {
                    fieldElement.classList.add('input-success');
                }
            }
        }
    }

    clearAllErrors() {
        this.errors = {};
        this.form.querySelectorAll('.error-message').forEach(el => {
            el.classList.add('hidden');
            el.textContent = '';
        });
        this.form.querySelectorAll('input, select, textarea').forEach(el => {
            el.classList.remove('input-error', 'input-success');
        });
    }

    showSuccessMessage() {
        const successMessage = document.getElementById('successMessage');
        if (successMessage) {
            successMessage.classList.remove('hidden');
            successMessage.scrollIntoView({ behavior: 'smooth', block: 'start' });
            
            // Reset form after 2 seconds
            setTimeout(() => {
                this.form.reset();
                this.clearAllErrors();
                successMessage.classList.add('hidden');
                this.form.style.display = 'block';
            }, 3000);
        }
    }

    scrollToFirstError() {
        const firstErrorFieldName = Object.keys(this.errors)[0];
        if (firstErrorFieldName) {
            const field = this.form.querySelector(`[name="${firstErrorFieldName}"]`);
            if (field) {
                field.scrollIntoView({ behavior: 'smooth', block: 'center' });
                field.focus();
            }
        }
    }

    // Validation helper functions
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    isValidPhone(phone) {
        // Accept various phone formats with +, -, (), spaces and digits
        const phoneRegex = /^[\d\s\-\+\(\)]{7,}$/;
        return phoneRegex.test(phone.replace(/\s/g, ''));
    }

    isValidName(name) {
        // Name should only contain letters, spaces and common diacritics
        const nameRegex = /^[a-zA-ZáéíóúÁÉÍÓÚàèìòùÀÈÌÒÙäëïöüÄËÏÖÜ\s'-]+$/;
        return nameRegex.test(name);
    }

    getFieldLabel(fieldName) {
        const labels = {
            companyName: 'Nombre de la empresa',
            email: 'Email',
            phone: 'Teléfono',
            fullName: 'Nombre completo',
            position: 'Puesto',
            annualTurnover: 'Facturación anual',
            numEmployees: 'Número de empleados',
            monthlyVolume: 'Volumen mensual',
            industrySector: 'Sector',
            challenges: 'Retos y expectativas',
            terms: 'Términos y condiciones'
        };
        return labels[fieldName] || fieldName;
    }
}

// Initialize form validation when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const validator = new FormValidator('applicationForm');
});
