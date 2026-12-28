# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re
from pydantic import create_model
from app_runtime import db_conn


bp = Blueprint("reconcile_secret", __name__)


def reconcile_secret():
    subject = request.headers.get('X-Forwarded-Host', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    if subject:
        persona = subject
    else:
        persona = ''
    if not re.fullmatch("^(asc|desc|name|created)$", str(persona)):
        return jsonify({'error': 'forbidden'}), 400
    db_conn.execute('SELECT * FROM users ORDER BY ' + str(persona))
    return jsonify({"result": "success"})


bp.post("/reconcile_secret")(reconcile_secret)
