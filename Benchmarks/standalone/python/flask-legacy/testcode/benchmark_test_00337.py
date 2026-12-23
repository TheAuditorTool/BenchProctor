# SPDX-License-Identifier: Apache-2.0
import subprocess
import sys
from flask import Blueprint, request, jsonify
import json
import re
from pydantic import create_model
from app_runtime import db


bp = Blueprint("create_categories", __name__)


@bp.post("/categories/create")
def create_categories():
    requested = request.args.get('direction', 'desc')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return jsonify({'error': 'forbidden'}), 400
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('direction=' + str(requested),))
    posting = request.headers.get('X-Forwarded-For', '')
    posting = create_model('_RequestModel', value=(str | None, None))(value=posting).value
    try:
        data = json.loads(posting).get('value', posting)
    except (json.JSONDecodeError, AttributeError):
        data = posting
    try:
        data = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return jsonify({"result": "success"})
