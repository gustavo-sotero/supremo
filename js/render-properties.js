/**
 * Property Rendering Engine
 * Dynamically renders property cards from data
 */
(function () {
  'use strict';

  // Property data
  const properties = {
    highlights: [
      {
        id: 16,
        code: '16',
        title: 'Torres da Brava Sirena',
        type: 'Apartamento',
        status: ['exclusivo', 'na-planta'],
        price: 2180000,
        address: {
          fullAddress: 'Rua Luci Canziani - Praia Brava, Itajaí'
        },
        specifications: {
          area: 110,
          bedrooms: 3,
          suites: 1,
          parkingSpaces: 2
        },
        images: [
          {
            url: 'img/imovel.jpg',
            alt: 'Apartamento Torres da Brava Sirena na Praia Brava'
          }
        ]
      },
      {
        id: 14,
        code: '14',
        title: 'Riviera Business & Mall',
        type: 'Sala Comercial',
        status: ['mobiliado', 'exclusivo'],
        price: 1300000,
        address: {
          fullAddress: 'Avenida Osvaldo Reis - Praia Brava, Itajaí'
        },
        specifications: {
          area: 49,
          parkingSpaces: 1
        },
        images: [
          {
            url: 'img/imovel.jpg',
            alt: 'Sala Comercial Riviera Business & Mall na Praia Brava'
          }
        ]
      },
      {
        id: 51,
        code: '51',
        title: 'Brisa do Mar',
        type: 'Cobertura',
        status: ['mobiliado'],
        price: 3600000,
        address: {
          fullAddress: 'Rua Camboriú - Fazenda, Itajaí'
        },
        specifications: {
          area: 264,
          bedrooms: 3,
          suites: 3,
          parkingSpaces: 2
        },
        images: [
          {
            url: 'img/imovel.jpg',
            alt: 'Cobertura Brisa do Mar na Fazenda, Itajaí'
          }
        ]
      }
    ],
    exclusive: [
      {
        id: 20,
        code: '20',
        title: 'Brava Select',
        type: 'Apartamento',
        status: ['exclusivo'],
        price: 2400000,
        address: {
          fullAddress: 'Rua Conselheiro Julio Kurrn - Praia Brava, Itajaí'
        },
        specifications: {
          area: 105,
          bedrooms: 3,
          suites: 1,
          parkingSpaces: 2
        },
        images: [
          {
            url: 'img/imovel.jpg',
            alt: 'Apartamento Brava Select na Praia Brava'
          }
        ]
      },
      {
        id: 18,
        code: '18',
        title: 'Splendore',
        type: 'Apartamento',
        status: ['exclusivo', 'na-planta'],
        price: 3100000,
        address: {
          fullAddress: 'Rua Flamboyants - Praia Brava, Itajaí'
        },
        specifications: {
          area: 125,
          bedrooms: 3,
          suites: 1,
          parkingSpaces: 2
        },
        images: [
          {
            url: 'img/imovel.jpg',
            alt: 'Apartamento Splendore na Praia Brava'
          }
        ]
      },
      {
        id: 16,
        code: '16',
        title: 'Torres da Brava Sirena',
        type: 'Apartamento',
        status: ['exclusivo', 'na-planta'],
        price: 2180000,
        address: {
          fullAddress: 'Rua Luiz Carpizan - Praia Brava, Itajaí'
        },
        specifications: {
          area: 119,
          bedrooms: 3,
          suites: 1,
          parkingSpaces: 2
        },
        images: [
          {
            url: 'img/imovel.jpg',
            alt: 'Apartamento Torres da Brava Sirena na Praia Brava'
          }
        ]
      }
    ]
  };

  /**
   * Render property badge
   */
  function renderBadge(status) {
    const badgeClasses = {
      exclusivo: 'badge-exclusive',
      mobiliado: 'badge-furnished',
      'na-planta': 'badge-launch'
    };
    const badgeLabels = {
      exclusivo: 'EXCLUSIVO',
      mobiliado: 'MOBILIADO',
      'na-planta': 'NA PLANTA'
    };
    return `<span class="badge ${badgeClasses[status]}">${badgeLabels[status]}</span>`;
  }

  /**
   * Render property specifications
   */
  function renderSpecs(specs) {
    const specsHTML = [];

    if (specs.area) {
      specsHTML.push(`<span>${specs.area}m²</span>`);
    }
    if (specs.bedrooms) {
      specsHTML.push(`<span>${specs.bedrooms} quartos</span>`);
    }
    if (specs.suites) {
      specsHTML.push(
        `<span>${specs.suites} suíte${specs.suites > 1 ? 's' : ''}</span>`
      );
    }
    if (specs.parkingSpaces) {
      specsHTML.push(
        `<span>${specs.parkingSpaces} vaga${
          specs.parkingSpaces > 1 ? 's' : ''
        }</span>`
      );
    }

    return specsHTML.join('\n            ');
  }

  /**
   * Render a property card
   */
  function renderPropertyCard(property) {
    const badges = property.status.map(renderBadge).join('');
    const specs = renderSpecs(property.specifications);

    return `
    <div class="col-lg-4 col-md-6">
      <div class="property-card">
        <div class="property-image">
          <img src="${property.images[0].url}" alt="${
      property.images[0].alt
    }" loading="lazy" width="360" height="220">
          <div class="property-badges">
            ${badges}
          </div>
        </div>
        <div class="property-info">
          <div class="property-price-row">
            <span class="property-price">R$ ${property.price.toLocaleString(
              'pt-BR'
            )}</span>
            <span class="property-code">Cód. ${property.code}</span>
          </div>
          <h3 class="property-title">${property.title} • ${property.type}</h3>
          <p class="property-address">${property.address.fullAddress}</p>
          <div class="property-specs">
            ${specs}
          </div>
        </div>
      </div>
    </div>
  `;
  }

  /**
   * Initialize property rendering
   */
  function init() {
    // Render highlights
    const highlightsContainer = document.querySelector(
      '.section-highlights .property-grid'
    );
    if (highlightsContainer && properties.highlights) {
      highlightsContainer.innerHTML = properties.highlights
        .map(renderPropertyCard)
        .join('');
    }

    // Render exclusive properties
    const exclusiveContainer = document.querySelector(
      '.section-exclusive .property-grid'
    );
    if (exclusiveContainer && properties.exclusive) {
      exclusiveContainer.innerHTML = properties.exclusive
        .map(renderPropertyCard)
        .join('');
    }
  }

  // Run on DOMContentLoaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
