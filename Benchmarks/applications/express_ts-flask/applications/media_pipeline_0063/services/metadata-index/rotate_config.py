# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import db_conn


bp = Blueprint("rotate_config", __name__)


@bp.post("/rotate_config")
def rotate_config():
    snippet = request.files['upload'].read().decode('utf-8', 'ignore')
    montage = ' '.join(str(snippet).split())
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(montage) + "'")
    return jsonify({"result": "success"})
