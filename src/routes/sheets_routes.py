from flask import Blueprint, request, jsonify
from src.services.google_sheets_service import SheetsService

sheets_bp = Blueprint('sheets', __name__)
sheets_service = SheetsService()

@sheets_bp.route('/sheets/eventos', methods=['GET'])
def listar_eventos():
    result = sheets_service.listar_eventos()
    return jsonify(result)

@sheets_bp.route('/sheets/eventos', methods=['POST'])
def salvar_evento():
    data = request.json
    result = sheets_service.salvar_evento(data)
    return jsonify(result)
