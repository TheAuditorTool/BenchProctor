# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model
from app_runtime import db_conn


bp = Blueprint("validate_config", __name__)


def validate_config():
    synopsis = request.headers.get('X-Forwarded-Host', '')
    synopsis = create_model('_RequestModel', value=(str | None, None))(value=synopsis).value
    if synopsis:
        byline = synopsis
    else:
        byline = ''
    db_conn.execute('SELECT * FROM users WHERE id = ?', (byline,))
    return jsonify({"result": "success"})


bp.post("/validate_config")(validate_config)
