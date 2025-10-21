# Doces Thalu - Sistema de Gestão de Eventos

Sistema completo de gerenciamento de eventos para doceria artesanal com integração ao Google Sheets.

## Funcionalidades

- Cadastro de eventos com planejamento de produtos
- Cálculo automático de custos (combustível, ajudantes, extras)
- Registro de vendas por produto
- Cálculo de lucro líquido
- Sincronização automática com Google Sheets
- Armazenamento local (LocalStorage) como backup
- Interface responsiva e moderna

## Tecnologias Utilizadas

### Frontend
- HTML5, CSS3, JavaScript
- Design responsivo com tema personalizado (tons de marrom e rosa)
- LocalStorage para persistência local

### Backend
- Python 3.11
- Flask (framework web)
- gspread (integração com Google Sheets)
- google-auth (autenticação)
- Flask-CORS (permitir requisições cross-origin)

## Configuração do Google Sheets

### Passo 1: Criar Projeto no Google Cloud

1. Acesse o [Google Cloud Console](https://console.cloud.google.com/)
2. Crie um novo projeto ou selecione um existente
3. Anote o ID do projeto

### Passo 2: Ativar a API do Google Sheets

1. No menu lateral, vá em **APIs e Serviços** > **Biblioteca**
2. Procure por "Google Sheets API"
3. Clique em **Ativar**

### Passo 3: Criar Conta de Serviço

1. Vá em **APIs e Serviços** > **Credenciais**
2. Clique em **Criar Credenciais** > **Conta de serviço**
3. Preencha os dados:
   - Nome: `doces-thalu-service`
   - Descrição: `Conta de serviço para o sistema Doces Thalu`
4. Clique em **Criar e continuar**
5. Pule as etapas de permissões (opcional)
6. Clique em **Concluir**

### Passo 4: Gerar Chave JSON

1. Na lista de contas de serviço, clique na conta recém-criada
2. Vá na aba **Chaves**
3. Clique em **Adicionar Chave** > **Criar nova chave**
4. Selecione o tipo **JSON**
5. Clique em **Criar**
6. O arquivo JSON será baixado automaticamente
7. **Renomeie o arquivo para `credentials.json`**
8. **Mova o arquivo para a pasta `src/` do projeto**

### Passo 5: Criar e Compartilhar a Planilha

1. Acesse o [Google Sheets](https://sheets.google.com/)
2. Crie uma nova planilha
3. Dê um nome significativo (ex: "Doces Thalu - Eventos")
4. Copie o **ID da planilha** da URL:
   ```
   https://docs.google.com/spreadsheets/d/SEU_ID_AQUI/edit
   ```
5. Abra o arquivo `credentials.json` e copie o valor do campo `client_email`
6. Na planilha, clique em **Compartilhar**
7. Cole o `client_email` e dê permissão de **Editor**
8. Clique em **Enviar**

### Passo 6: Configurar Variáveis de Ambiente

Edite o arquivo `src/config.py` e atualize:

```python
SPREADSHEET_ID = 'SEU_ID_DA_PLANILHA_AQUI'
SHEET_NAME = 'Eventos'  # Nome da aba (será criada automaticamente)
```

## Instalação e Execução Local

### 1. Ativar o ambiente virtual

```bash
cd doces_thalu_backend
source venv/bin/activate  # Linux/Mac
# ou
venv\Scripts\activate  # Windows
```

### 2. Instalar dependências (se necessário)

```bash
pip install -r requirements.txt
```

### 3. Configurar credenciais

- Coloque o arquivo `credentials.json` na pasta `src/`
- Atualize o `SPREADSHEET_ID` no arquivo `src/config.py`

### 4. Executar o servidor

```bash
python src/main.py
```

O aplicativo estará disponível em: `http://localhost:5000`

## Estrutura do Projeto

```
doces_thalu_backend/
├── src/
│   ├── static/              # Frontend (HTML, CSS, JS, imagens)
│   │   ├── index.html
│   │   ├── style.css
│   │   ├── script.js
│   │   └── logo_thalu.jpg
│   ├── routes/              # Rotas da API
│   │   ├── eventos.py       # Endpoints de eventos
│   │   └── user.py          # Endpoints de usuários (template)
│   ├── services/            # Serviços de integração
│   │   └── sheets_service.py  # Integração com Google Sheets
│   ├── models/              # Modelos de dados
│   ├── database/            # Banco de dados SQLite (não usado)
│   ├── config.py            # Configurações do app
│   ├── credentials.json     # Credenciais do Google (NÃO COMMITAR!)
│   ├── credentials.json.example  # Exemplo de credenciais
│   └── main.py              # Arquivo principal
├── venv/                    # Ambiente virtual Python
├── requirements.txt         # Dependências Python
└── README.md               # Este arquivo
```

## API Endpoints

### POST /api/eventos
Cria um novo evento e salva no Google Sheets

**Body:**
```json
{
  "id": 1234567890,
  "dataCriacao": "2025-10-10T12:00:00.000Z",
  "nome": "Feira da Praça",
  "enderecoEvento": "Praça Central, 100",
  "enderecoPartida": "Rua das Flores, 50",
  "distanciaKm": 10.5,
  "custoCombustivel": 5.75,
  "custoAjudantes": 100.00,
  "custosExtras": 20.00,
  "totalCustos": 125.75,
  "totalVendas": 0,
  "lucroLiquido": 0,
  "dataRegistroVendas": "",
  "produtos": [...]
}
```

### PUT /api/eventos/:id/vendas
Atualiza as vendas de um evento existente

**Body:**
```json
{
  "totalVendas": 450.00,
  "lucroLiquido": 324.25,
  "dataRegistroVendas": "2025-10-10T18:00:00.000Z",
  "produtos": [...]
}
```

### GET /api/eventos
Lista todos os eventos da planilha

### GET /api/health
Verifica o status da API e da conexão com Google Sheets

## Estrutura da Planilha Google Sheets

A planilha terá as seguintes colunas (criadas automaticamente):

| Coluna | Nome | Tipo |
|--------|------|------|
| A | ID do Evento | Número |
| B | Data de Criação | Data/Hora |
| C | Nome do Evento | Texto |
| D | Local do Evento | Texto |
| E | Endereço de Partida | Texto |
| F | Distância (km) | Número |
| G | Custo Combustível (R$) | Número |
| H | Custo Ajudantes (R$) | Número |
| I | Custos Extras (R$) | Número |
| J | Total de Custos (R$) | Número |
| K | Total de Vendas (R$) | Número |
| L | Lucro Líquido (R$) | Número |
| M | Data de Registro de Vendas | Data/Hora |
| N | Produtos Vendidos (JSON) | Texto |

## Produtos Pré-Cadastrados

O sistema já vem com os seguintes produtos configurados:

- Brownie Tradicional (R$ 8,00)
- Brownie Nutella (R$ 10,00)
- Brownie Maracujá (R$ 9,00)
- Brownie Prestígio (R$ 9,00)
- Brownie Brigadeiro (R$ 9,00)
- Brownie Paçoca (R$ 9,00)
- Brownie Doce de Leite (R$ 9,00)
- Mousse Limão (R$ 7,00)
- Mousse Chocolate (R$ 7,00)
- Mousse Ninho com Nutella (R$ 8,00)
- Torta Cookie com Nutella (R$ 12,00)
- Torta Cookie Kinder (R$ 12,00)
- Torta Brownie (R$ 14,00)
- Torta Whisky (R$ 15,00)
- Biscoito de Ninho com Chocolate Branco (R$ 6,00)
- Coxinha de Brigadeiro com Morango (R$ 7,00)
- Café (em cápsula) (R$ 5,00)
- Água (R$ 3,00)

## Segurança

⚠️ **IMPORTANTE:**
- **NUNCA** commite o arquivo `credentials.json` no Git
- Adicione `credentials.json` ao `.gitignore`
- Mantenha as credenciais em local seguro
- Use variáveis de ambiente em produção

## Implantação

Para implantar o aplicativo em produção, certifique-se de:

1. Atualizar `requirements.txt`:
   ```bash
   pip freeze > requirements.txt
   ```

2. Configurar variáveis de ambiente no servidor:
   - `SPREADSHEET_ID`: ID da planilha
   - `SHEET_NAME`: Nome da aba
   - `GOOGLE_CREDENTIALS_FILE`: Caminho para credentials.json

3. O frontend já está integrado no diretório `static/`

4. O servidor Flask está configurado para servir o frontend

## Suporte

Para dúvidas ou problemas:
- Verifique se as credenciais estão corretas
- Confirme que a planilha foi compartilhada com o `client_email`
- Verifique os logs do servidor para erros específicos
- Teste o endpoint `/api/health` para verificar a conexão

## Licença

© 2025 Doces Thalu - Todos os direitos reservados

