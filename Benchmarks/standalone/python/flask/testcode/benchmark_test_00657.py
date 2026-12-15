# SPDX-License-Identifier: Apache-2.0
import hashlib
import hmac
from flask import Blueprint, request, jsonify
import secrets
from pydantic import create_model
from app_runtime import db


bp = Blueprint("review_quotes", __name__)


@bp.post("/review", endpoint="quotes_review")
def review_quotes():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    pending = list(str(json_value).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    with open('/run/secrets/password_pepper', 'rb') as fh:
        pepper = fh.read().strip()
    peppered = hmac.new(pepper, str(data).encode(), hashlib.sha256)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, peppered.hexdigest()))
    return jsonify({'username': username}), 201
