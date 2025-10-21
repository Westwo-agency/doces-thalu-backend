import os
import sys
from flask import Flask
from flask_cors import CORS

# Garante que a pasta src esteja no path
BASE_DIR = os.path.abspath(os.path.dirname(__file__))
sys.path.insert(0, BASE_DIR)

# Importa o banco e as rotas
from src.models import db
from src.routes.user import user_bp
from src.routes.eventos import eventos_bp

# Inicializa o Flask
app = Flask(__name__)
CORS(app)

# Configuração do banco de dados
# Ajuste a URI se necessário
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///database.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

# Inicializa o banco com a app
db.init_app(app)

# Registra as rotas
app.register_blueprint(user_bp, url_prefix='/user')
app.register_blueprint(eventos_bp, url_prefix='/eventos')

# Rota teste
@app.route('/')
def index():
    return "Backend rodando! 🚀"

# Roda o servidor
if __name__ == "__main__":
    app.run(debug=True)
from src.routes.sheets_routes import sheets_bp
app.register_blueprint(sheets_bp)
