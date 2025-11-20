# Ewé Orixá - Flask Version 🌿

**Catálogo de Plantas e Ervas Sagradas do Candomblé**

Versão em Python/Flask da aplicação web que documenta 185 espécies de plantas utilizadas nos rituais de candomblé.

## 📖 Sobre o Projeto

Este projeto preserva o conhecimento tradicional afro-brasileiro sobre as folhas sagradas (ewé) dos orixás, apresentando informações detalhadas sobre cada planta em uma interface web intuitiva.

### Informações Disponíveis

- **Nome em Iorubá** - Nome litúrgico tradicional
- **Nome Popular Brasileiro** - Denominação comum no Brasil
- **Nome Científico** - Nomenclatura botânica atualizada
- **Origem e Substituição** - Documentação sobre plantas africanas substituídas por espécies brasileiras
- **Orixá(s) Associados** - Divindades relacionadas a cada planta
- **Links para Imagens** - Google Images, Wikimedia Commons e iNaturalist

## 🚀 Instalação e Execução

### Pré-requisitos

- Python 3.11 ou superior
- pip (gerenciador de pacotes Python)

### Instalação

1. Clone o repositório:
```bash
git clone https://github.com/kanazux/ewe_orixa_flask.git
cd ewe_orixa_flask
```

2. Crie um ambiente virtual (recomendado):
```bash
python3 -m venv venv
source venv/bin/activate  # No Windows: venv\Scripts\activate
```

3. Instale as dependências:
```bash
pip install -r requirements.txt
```

### Executar a Aplicação

```bash
python3 app.py
```

A aplicação estará disponível em: `http://localhost:5000`

## 📁 Estrutura do Projeto

```
ewe_orixa_flask/
├── app.py                 # Aplicação Flask principal
├── requirements.txt       # Dependências Python
├── README.md             # Este arquivo
├── static/
│   ├── css/
│   │   └── style.css     # Estilos CSS
│   ├── js/
│   │   └── main.js       # JavaScript frontend
│   └── data/
│       └── plantas.json  # Dados das 185 plantas
└── templates/
    ├── base.html         # Template base
    └── index.html        # Página principal
```

## 🛠️ Tecnologias

### Backend
- **Python 3.11** - Linguagem de programação
- **Flask 3.0** - Framework web minimalista
- **JSON** - Armazenamento de dados

### Frontend
- **HTML5** - Estrutura
- **CSS3** - Estilização (tema natural/terroso)
- **JavaScript (Vanilla)** - Interatividade
- **Fetch API** - Requisições assíncronas

## 🔍 Funcionalidades

- ✅ **Busca em Tempo Real** - Pesquise por nome em iorubá, popular ou científico
- ✅ **Filtros por Orixá** - Visualize plantas específicas de cada divindade
- ✅ **Interface Responsiva** - Funciona em desktop e mobile
- ✅ **API REST** - Endpoint `/api/plantas` com suporte a filtros
- ✅ **Design Temático** - Cores naturais/terrosas inspiradas na natureza

## 📚 API Endpoints

### GET /
Página principal da aplicação

### GET /api/plantas
Retorna lista de plantas em formato JSON

**Parâmetros opcionais:**
- `busca` - Termo de busca (nome popular, científico, iorubá ou orixá)
- `orixa` - Filtrar por orixá específico

**Exemplo:**
```bash
curl "http://localhost:5000/api/plantas?busca=mamona&orixa=Exú"
```

## 🌍 Contexto Histórico

Durante a diáspora africana, os povos escravizados trouxeram consigo o conhecimento sagrado sobre as plantas utilizadas nos cultos aos orixás. No Brasil, muitas espécies africanas não existiam, levando à identificação de plantas nativas com propriedades similares - um processo chamado de **substituição botânica**.

## 📚 Fontes Acadêmicas

- **Voeks, R. A. (1997).** *Sacred Leaves of Candomblé: African Magic, Medicine, and Religion in Brazil*. University of Texas Press.
- Artigos científicos de etnobotânica de terreiros de candomblé
- Documentação tradicional de casas de axé
- Trabalhos de mestrado e doutorado sobre plantas rituais

## 🙏 Respeito ao Fundamento

Este catálogo foi desenvolvido com profundo respeito às tradições do candomblé. Muitas informações sobre plantas são consideradas **fundamento** (conhecimento sagrado) e não foram incluídas nesta compilação pública.

> *"Kosi ewé, kosi orixá"* - Sem folha, não há orixá

## 📄 Licença

Este projeto é de código aberto e está disponível para fins educacionais e de preservação cultural.

## 🤝 Contribuições

Contribuições são bem-vindas! Se você possui conhecimento tradicional ou acadêmico sobre plantas do candomblé e deseja contribuir:

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-planta`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova planta'`)
4. Push para a branch (`git push origin feature/nova-planta`)
5. Abra um Pull Request

## 🔗 Links Relacionados

- [Versão React](https://github.com/kanazux/ewe_orixa) - Versão original em React + TypeScript

---

**Axé!** 🌿

Desenvolvido com respeito às tradições afro-brasileiras
