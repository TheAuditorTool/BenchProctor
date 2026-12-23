# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import requests
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("audit_index", __name__)


def audit_index():
    phrase = requests.get('https://api.partner.example.com/v1/profile').text
    parts = str(phrase).split(',')
    montage = ' '.join(parts)
    try:
        montage = int(montage)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users WHERE id = ' + str(montage))
    return jsonify({"result": "success"})


bp.post("/audit_index")(audit_index)
