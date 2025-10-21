"""
Rotas da API para gerenciamento de eventos
"""
from flask import Blueprint, request, jsonify
from src.services.sheets_service import SheetsService

eventos_bp = Blueprint('eventos', __name__)

# Inicializar o serviço do Google Sheets
try:
    sheets_service = SheetsService()
except Exception as e:
    print(f"⚠ Aviso: Não foi possível inicializar o SheetsService: {str(e)}")
    sheets_service = None


@eventos_bp.route('/eventos', methods=['POST'])
def criar_evento():
    """
    Endpoint para criar/salvar um novo evento
    """
    if not sheets_service:
        return jsonify({
            'success': False,
            'message': 'Serviço do Google Sheets não está configurado. Verifique as credenciais.'
        }), 500
    
    try:
        # Obter dados do corpo da requisição
        evento_data = request.get_json()
        
        if not evento_data:
            return jsonify({
                'success': False,
                'message': 'Dados do evento não fornecidos'
            }), 400
        
        # Salvar no Google Sheets
        resultado = sheets_service.salvar_evento(evento_data)
        
        if resultado['success']:
            return jsonify(resultado), 201
        else:
            return jsonify(resultado), 500
            
    except Exception as e:
        return jsonify({
            'success': False,
            'message': f'Erro ao processar requisição: {str(e)}'
        }), 500


@eventos_bp.route('/eventos/<evento_id>/vendas', methods=['PUT'])
def atualizar_vendas(evento_id):
    """
    Endpoint para atualizar as vendas de um evento
    """
    if not sheets_service:
        return jsonify({
            'success': False,
            'message': 'Serviço do Google Sheets não está configurado. Verifique as credenciais.'
        }), 500
    
    try:
        # Obter dados do corpo da requisição
        vendas_data = request.get_json()
        
        if not vendas_data:
            return jsonify({
                'success': False,
                'message': 'Dados de vendas não fornecidos'
            }), 400
        
        # Atualizar no Google Sheets
        resultado = sheets_service.atualizar_vendas(evento_id, vendas_data)
        
        if resultado['success']:
            return jsonify(resultado), 200
        else:
            return jsonify(resultado), 500
            
    except Exception as e:
        return jsonify({
            'success': False,
            'message': f'Erro ao processar requisição: {str(e)}'
        }), 500


@eventos_bp.route('/eventos', methods=['GET'])
def listar_eventos():
    """
    Endpoint para listar todos os eventos
    """
    if not sheets_service:
        return jsonify({
            'success': False,
            'message': 'Serviço do Google Sheets não está configurado. Verifique as credenciais.',
            'eventos': []
        }), 500
    
    try:
        resultado = sheets_service.listar_eventos()
        return jsonify(resultado), 200
    except Exception as e:
        return jsonify({
            'success': False,
            'message': f'Erro ao processar requisição: {str(e)}',
            'eventos': []
        }), 500


@eventos_bp.route('/health', methods=['GET'])
def health_check():
    """
    Endpoint para verificar o status da API
    """
    return jsonify({
        'status': 'ok',
        'sheets_service': 'connected' if sheets_service else 'not configured'
    }), 200

