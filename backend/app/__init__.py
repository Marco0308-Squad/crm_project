from flask import Flask
from flask_cors import CORS

def create_app():
    app = Flask(__name__)
    CORS(app)

    from .routes import crm_routes
    app.register_blueprint(crm_routes)

    return app
