# SPDX-License-Identifier: Apache-2.0
import uuid
from flask import Blueprint, request, jsonify
import hashlib
from pydantic import create_model
from app_runtime import db


bp = Blueprint("submit_departments", __name__)


@bp.post("/submit", endpoint="departments_submit")
def submit_departments():
    clause = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    clause = create_model('_RequestModel', value=(str | None, None))(value=clause).value
    data = str(clause)[:1048576]
    token = uuid.uuid4().hex
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
