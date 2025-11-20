"""
Ewé Orixá - Catálogo de Plantas Sagradas do Candomblé
Aplicação Flask para visualização de plantas e ervas utilizadas nos rituais
"""

import json
from flask import Flask, render_template, jsonify, request

app = Flask(__name__)


def carregar_plantas():
    """Carrega dados das plantas do arquivo JSON."""
    with open('static/data/plantas.json', 'r', encoding='utf-8') as f:
        return json.load(f)


@app.route('/')
def index():
    """Página principal com catálogo de plantas."""
    plantas = carregar_plantas()
    
    # Extrair lista única de orixás
    orixas_set = set()
    for planta in plantas:
        orixas_list = [o.strip() for o in planta['orixa'].split(',')]
        orixas_set.update(orixas_list)
    
    orixas = sorted(list(orixas_set))
    
    return render_template(
        'index.html',
        total_plantas=len(plantas),
        orixas=orixas
    )


@app.route('/api/plantas')
def api_plantas():
    """API endpoint para obter lista de plantas com filtros."""
    plantas = carregar_plantas()
    
    # Filtros opcionais
    busca = request.args.get('busca', '').lower()
    orixa_filtro = request.args.get('orixa', '').lower()
    
    # Aplicar filtros
    if busca:
        plantas = [
            p for p in plantas
            if busca in p['nomePopular'].lower()
            or busca in p['nomeCientifico'].lower()
            or busca in p['nomeIoruba'].lower()
            or busca in p['orixa'].lower()
        ]
    
    if orixa_filtro and orixa_filtro != 'todos':
        plantas = [
            p for p in plantas
            if orixa_filtro in p['orixa'].lower()
        ]
    
    return jsonify(plantas)


@app.route('/planta/<int:index>')
def planta_detalhes(index):
    """Página de detalhes de uma planta específica."""
    plantas = carregar_plantas()
    
    if 0 <= index < len(plantas):
        planta = plantas[index]
        return render_template('planta.html', planta=planta, index=index)
    
    return "Planta não encontrada", 404


if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
