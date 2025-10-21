import gspread
from google.oauth2.service_account import Credentials

# Caminho para o arquivo de credenciais
CREDENTIALS_FILE = "src/credentials.json"  # ajuste para o caminho correto

# ID da planilha e nome da aba
SPREADSHEET_ID = "1IgnM35eaqFLdrtHrVv55uosNtbTssAtx_Gaa7qEZkAU"
SHEET_NAME = "Eventos"  # ou o nome da aba da planilha

# Autenticação com escopos
SCOPES = [
    "https://www.googleapis.com/auth/spreadsheets",
    "https://www.googleapis.com/auth/drive"
]

creds = Credentials.from_service_account_file(CREDENTIALS_FILE, scopes=SCOPES)
client = gspread.authorize(creds)


# Abrir a planilha
sheet = client.open_by_key(SPREADSHEET_ID).worksheet(SHEET_NAME)

# Ler dados da planilha
valores = sheet.get_all_records()
print("Dados da planilha:", valores)

# Escrever na planilha (linha 2, coluna 1)
sheet.update_cell(2, 1, "Teste inserido pelo Python")
print("Escrito com sucesso na planilha!")


