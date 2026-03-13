import os
from flask import Flask
from flask_cors import CORS
from dotenv import load_dotenv
from .database import init_db
from .routes import register_routes

load_dotenv()


def create_app():
    app = Flask(__name__)

    app.config['SECRET_KEY'] = os.getenv('SECRET_KEY', 'dev-secret-key')
    app.config['CORS_ORIGIN'] = os.getenv('CORS_ORIGIN', 'http://localhost:5173')

    CORS(app, resources={r'/api/*': {'origins': app.config['CORS_ORIGIN']}})

    with app.app_context():
        init_db()

    register_routes(app)

    return app
