/**
 * Property search form functionality
 * Handles form submission and filtering
 */
(function () {
  'use strict';

  const form = document.getElementById('propertySearchForm');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Get form values
    const formData = {
      tipo: document.getElementById('propertyType').value,
      cidade: document.getElementById('city').value,
      bairro: document.getElementById('neighborhood').value,
      valor: document.getElementById('priceRange').value,
      codigo: document.getElementById('propertyCode').value
    };

    // Build query string
    const params = new URLSearchParams();
    Object.keys(formData).forEach((key) => {
      if (
        formData[key] &&
        formData[key] !== 'Todos' &&
        formData[key] !== 'Todas' &&
        formData[key] !== 'Qualquer' &&
        formData[key] !== 'Selecione' &&
        formData[key] !== ''
      ) {
        params.append(key, formData[key]);
      }
    });

    // For now, log the search parameters (development only)
    // In production, this would redirect to a search results page
    console.log('Search parameters:', Object.fromEntries(params));

    // Example: Redirect to search results page
    // window.location.href = '/imoveis?' + params.toString();

    // Show user feedback
    alert(
      'Funcionalidade de busca em desenvolvimento. Parâmetros: ' +
        params.toString()
    );
  });

  // Optional: Add real-time filtering capability
  const filterInputs = form.querySelectorAll('select, input');
  filterInputs.forEach((input) => {
    input.addEventListener('change', function () {
      // Could implement live filtering here
      console.log('Filter changed:', this.name, this.value);
    });
  });

  // Make labels clickable to open/focus their associated inputs
  const searchLabels = document.querySelectorAll('.search-field label');
  searchLabels.forEach((label) => {
    label.addEventListener('click', function (e) {
      // Prevent default label behavior to handle it manually
      e.preventDefault();

      const forAttribute = this.getAttribute('for');
      if (forAttribute) {
        const targetInput = document.getElementById(forAttribute);
        if (targetInput) {
          // Focus the input
          targetInput.focus();

          // If it's a select, programmatically open it
          if (targetInput.tagName === 'SELECT') {
            // Modern browsers support this
            if (targetInput.showPicker) {
              targetInput.showPicker();
            } else {
              // Fallback: dispatch click event
              targetInput.click();
            }
          }
        }
      }
    });
  });
})();
