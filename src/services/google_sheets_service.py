"""
Serviço para integração com Google Sheets API
"""
import gspread
from google.oauth2.service_account import Credentials
from datetime import datetime
import json
import os
from src.config import SPREADSHEET_ID, SHEET_NAME, CREDENTIALS_FILE


class SheetsService:
    """
    Classe para gerenciar a comunicação com o Google Sheets
    """
    
    def __init__(self):
        """
        Inicializa o serviço e autentica com o Google Sheets
        """
        self.client = None
        self.spreadsheet = None
        self.worksheet = None
        self._authenticate()
    
    def _authenticate(self):
        """
        Autentica com o Google Sheets usando Service Account
        """
        try:
            # Definir os escopos necessários
            scopes = [
                'https://www.googleapis.com/auth/spreadsheets',
                'https://www.googleapis.com/auth/drive'
            ]
            
            # Verificar se o arquivo de credenciais existe
            if not os.path.exists(CREDENTIALS_FILE):
                raise FileNotFoundError(
                    f"Arquivo de credenciais não encontrado: {CREDENTIALS_FILE}\n"
                    "Por favor, baixe o arquivo JSON da conta de serviço do Google Cloud Console."
                )
            
            # Autenticar usando as credenciais
            credentials = Credentials.from_service_account_file(
                CREDENTIALS_FILE,
                scopes=scopes
            )
            
            # Criar cliente gspread
            self.client = gspread.authorize(credentials)
            
            # Abrir a planilha
            if not SPREADSHEET_ID:
                raise ValueError(
                    "SPREADSHEET_ID não configurado. "
                    "Por favor, defina a variável de ambiente ou atualize config.py"
                )
            
            self.spreadsheet = self.client.open_by_key(SPREADSHEET_ID)
            
            # Tentar abrir a aba, ou criar se não existir
            try:
                self.worksheet = self.spreadsheet.worksheet(SHEET_NAME)
            except gspread.exceptions.WorksheetNotFound:
                self.worksheet = self.spreadsheet.add_worksheet(
                    title=SHEET_NAME,
                    rows=1000,
                    cols=20
                )
                # Adicionar cabeçalhos
                self._initialize_headers()
            
            print(f"✓ Conectado ao Google Sheets: {self.spreadsheet.title}")
            
        except Exception as e:
            print(f"✗ Erro ao autenticar com Google Sheets: {str(e)}")
            raise
    
    def _initialize_headers(self):
        """
        Inicializa os cabeçalhos da planilha se ela for nova
        """
        headers = [
            'ID do Evento',
            'Data de Criação',
            'Nome do Evento',
            'Local do Evento',
            'Endereço de Partida',
            'Distância (km)',
            'Custo Combustível (R$)',
            'Custo Ajudantes (R$)',
            'Custos Extras (R$)',
            'Total de Custos (R$)',
            'Total de Vendas (R$)',
            'Lucro Líquido (R$)',
            'Data de Registro de Vendas',
            'Produtos Vendidos (JSON)'
        ]
        
        self.worksheet.update('A1:N1', [headers])
        
        # Formatar cabeçalhos (negrito)
        self.worksheet.format('A1:N1', {
            'textFormat': {'bold': True},
            'backgroundColor': {'red': 0.55, 'green': 0.27, 'blue': 0.07}  # Marrom
        })
    
    def salvar_evento(self, evento_data):
        """
        Salva os dados de um evento na planilha
        
        Args:
            evento_data (dict): Dicionário com os dados do evento
        
        Returns:
            dict: Resposta com status e mensagem
        """
        try:
            # Verificar se já existe um cabeçalho
            if not self.worksheet.row_values(1):
                self._initialize_headers()
            
            # Preparar os dados para inserção
            row_data = [
                evento_data.get('id', ''),
                evento_data.get('dataCriacao', ''),
                evento_data.get('nome', ''),
                evento_data.get('enderecoEvento', ''),
                evento_data.get('enderecoPartida', ''),
                evento_data.get('distanciaKm', 0),
                evento_data.get('custoCombustivel', 0),
                evento_data.get('custoAjudantes', 0),
                evento_data.get('custosExtras', 0),
                evento_data.get('totalCustos', 0),
                evento_data.get('totalVendas', 0),
                evento_data.get('lucroLiquido', 0),
                evento_data.get('dataRegistroVendas', ''),
                json.dumps(evento_data.get('produtos', []), ensure_ascii=False)
            ]
            
            # Adicionar linha à planilha
            self.worksheet.append_row(row_data, value_input_option='USER_ENTERED')
            
            return {
                'success': True,
                'message': 'Evento salvo com sucesso no Google Sheets!'
            }
            
        except Exception as e:
            print(f"✗ Erro ao salvar evento: {str(e)}")
            return {
                'success': False,
                'message': f'Erro ao salvar evento: {str(e)}'
            }
    
    def atualizar_vendas(self, evento_id, vendas_data):
        """
        Atualiza os dados de vendas de um evento existente
        
        Args:
            evento_id (str): ID do evento
            vendas_data (dict): Dados de vendas
        
        Returns:
            dict: Resposta com status e mensagem
        """
        try:
            # Buscar a linha do evento pelo ID
            cell = self.worksheet.find(str(evento_id))
            
            if not cell:
                return {
                    'success': False,
                    'message': 'Evento não encontrado na planilha'
                }
            
            row_num = cell.row
            
            # Atualizar as colunas de vendas (K, L, M, N)
            self.worksheet.update(f'K{row_num}:M{row_num}', [[
                vendas_data.get('totalVendas', 0),
                vendas_data.get('lucroLiquido', 0),
                vendas_data.get('dataRegistroVendas', '')
            ]])
            
            # Atualizar produtos vendidos se fornecido
            if 'produtos' in vendas_data:
                self.worksheet.update(f'N{row_num}', 
                    json.dumps(vendas_data['produtos'], ensure_ascii=False))
            
            return {
                'success': True,
                'message': 'Vendas atualizadas com sucesso no Google Sheets!'
            }
            
        except Exception as e:
            print(f"✗ Erro ao atualizar vendas: {str(e)}")
            return {
                'success': False,
                'message': f'Erro ao atualizar vendas: {str(e)}'
            }
    
    def listar_eventos(self):
        """
        Lista todos os eventos da planilha
        
        Returns:
            list: Lista de eventos
        """
        try:
            # Obter todos os registros
            records = self.worksheet.get_all_records()
            return {
                'success': True,
                'eventos': records
            }
        except Exception as e:
            print(f"✗ Erro ao listar eventos: {str(e)}")
            return {
                'success': False,
                'message': f'Erro ao listar eventos: {str(e)}',
                'eventos': []
            }

