// Estado da aplicação
let todasPlantas = [];
let plantasFiltradas = [];
let buscaAtual = '';
let orixaAtual = 'todos';

// Elementos DOM
const searchInput = document.getElementById('searchInput');
const plantasContainer = document.getElementById('plantasContainer');
const loading = document.getElementById('loading');
const noResults = document.getElementById('noResults');
const countCurrent = document.getElementById('countCurrent');
const countTotal = document.getElementById('countTotal');
const badges = document.querySelectorAll('.badge');

// Carregar plantas ao iniciar
document.addEventListener('DOMContentLoaded', () => {
    carregarPlantas();
    
    // Event listeners
    searchInput.addEventListener('input', (e) => {
        buscaAtual = e.target.value;
        filtrarPlantas();
    });
    
    badges.forEach(badge => {
        badge.addEventListener('click', () => {
            // Remover active de todos
            badges.forEach(b => b.classList.remove('active'));
            // Adicionar active ao clicado
            badge.classList.add('active');
            
            orixaAtual = badge.dataset.orixa;
            filtrarPlantas();
        });
    });
});

// Carregar plantas da API
async function carregarPlantas() {
    try {
        loading.style.display = 'block';
        plantasContainer.style.display = 'none';
        noResults.style.display = 'none';
        
        const response = await fetch('/api/plantas');
        todasPlantas = await response.json();
        plantasFiltradas = todasPlantas;
        
        renderizarPlantas();
    } catch (error) {
        console.error('Erro ao carregar plantas:', error);
        noResults.innerHTML = '<p>Erro ao carregar plantas. Tente novamente.</p>';
        noResults.style.display = 'block';
    } finally {
        loading.style.display = 'none';
    }
}

// Filtrar plantas
async function filtrarPlantas() {
    try {
        loading.style.display = 'block';
        plantasContainer.style.display = 'none';
        
        const params = new URLSearchParams();
        if (buscaAtual) params.append('busca', buscaAtual);
        if (orixaAtual !== 'todos') params.append('orixa', orixaAtual);
        
        const response = await fetch(`/api/plantas?${params}`);
        plantasFiltradas = await response.json();
        
        renderizarPlantas();
    } catch (error) {
        console.error('Erro ao filtrar plantas:', error);
    } finally {
        loading.style.display = 'none';
    }
}

// Renderizar plantas
function renderizarPlantas() {
    countCurrent.textContent = plantasFiltradas.length;
    
    if (plantasFiltradas.length === 0) {
        plantasContainer.style.display = 'none';
        noResults.style.display = 'block';
        return;
    }
    
    noResults.style.display = 'none';
    plantasContainer.style.display = 'grid';
    
    plantasContainer.innerHTML = plantasFiltradas.map((planta, index) => `
        <div class="planta-card">
            <div class="planta-content">
                <div class="planta-image">
                    ${criarImagemPlanta(planta)}
                </div>
                <div class="planta-info">
                    <h3 class="planta-title">${planta.nomePopular}</h3>
                    <p class="planta-scientific">${planta.nomeCientifico}</p>
                    
                    <div class="info-grid">
                        <div class="info-item">
                            <div class="info-label">Nome em Iorubá:</div>
                            <div class="info-value">${planta.nomeIoruba || '—'}</div>
                        </div>
                        
                        <div class="info-item">
                            <div class="info-label">Orixá(s):</div>
                            <div class="orixa-badges">
                                ${planta.orixa.split(',').map(o => `
                                    <span class="orixa-badge">${o.trim()}</span>
                                `).join('')}
                            </div>
                        </div>
                        
                        <div class="info-item origem-full">
                            <div class="info-label">Origem e Substituição:</div>
                            <div class="info-value">${planta.origem}</div>
                        </div>
                    </div>
                    
                    <div class="image-links">
                        <div class="links-label">Ver imagens da planta:</div>
                        <div class="links-buttons">
                            <a href="${planta.linkImagemGoogle}" target="_blank" rel="noopener noreferrer" class="link-button">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                                    <polyline points="15 3 21 3 21 9"/>
                                    <line x1="10" y1="14" x2="21" y2="3"/>
                                </svg>
                                Google Images
                            </a>
                            <a href="${planta.linkWikimedia}" target="_blank" rel="noopener noreferrer" class="link-button">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                                    <polyline points="15 3 21 3 21 9"/>
                                    <line x1="10" y1="14" x2="21" y2="3"/>
                                </svg>
                                Wikimedia
                            </a>
                            <a href="${planta.linkINaturalist}" target="_blank" rel="noopener noreferrer" class="link-button">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                                    <polyline points="15 3 21 3 21 9"/>
                                    <line x1="10" y1="14" x2="21" y2="3"/>
                                </svg>
                                iNaturalist
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Criar elemento de imagem da planta
function criarImagemPlanta(planta) {
    // Por enquanto, usar placeholder
    // Em produção, buscar imagem via GBIF API
    const nomeCientifico = planta.nomeCientifico.split(' ').slice(0, 2).join(' ');
    
    return `
        <div class="placeholder">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/>
                <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
            </svg>
            <div class="placeholder-text">${planta.nomePopular}</div>
            <div class="placeholder-scientific">${nomeCientifico}</div>
        </div>
    `;
}
