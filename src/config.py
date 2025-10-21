"""
Configuração do aplicativo Doces Thalu Backend
"""
import os

# ID da planilha do Google Sheets
# Para obter o ID, abra sua planilha e copie a parte da URL entre /d/ e /edit
# Exemplo: https://docs.google.com/spreadsheets/d/SEU_ID_AQUI/edit
SPREADSHEET_ID = os.environ.get('SPREADSHEET_ID', '')

# Nome da aba/planilha onde os dados serão salvos
SHEET_NAME = os.environ.get('SHEET_NAME', 'Eventos')

# Caminho para o arquivo de credenciais do Google Service Account
# Este arquivo JSON deve ser baixado do Google Cloud Console
CREDENTIALS_FILE = os.environ.get('GOOGLE_CREDENTIALS_FILE', 
                                   os.path.join(os.path.dirname(__file__), 'credentials.json'))

# Caminho do banco de dados SQLite
BASE_DIR = os.path.abspath(os.path.dirname(__file__))
DATABASE_PATH = os.path.join(BASE_DIR, 'data', 'database.db')

# Cria a pasta 'data' automaticamente, se não existir
os.makedirs(os.path.dirname(DATABASE_PATH), exist_ok=True)

SQLALCHEMY_DATABASE_URI = f"sqlite:///{DATABASE_PATH}"
SQLALCHEMY_TRACK_MODIFICATIONS = False
import os

# Caminho do arquivo JSON de credenciais do Google
CREDENTIALS_FILE = os.path.join("src", "credentials.json")

# ID da planilha (pegue no link do Google Sheets)
SPREADSHEET_ID = "1IgnM35eaqFLdrtHrVv55uosNtbTssAtx_Gaa7qEZkAU"

# Nome da aba que o sistema vai usar
SHEET_NAME = "Eventos"


