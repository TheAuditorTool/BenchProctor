# SPDX-License-Identifier: Apache-2.0
import os
import base64
from flask import Blueprint, request, jsonify
import json
import hashlib
from pydantic import create_model
from app_runtime import db


bp = Blueprint("rate_plans", __name__)


@bp.post("/plans/rate")
def rate_plans():
    block = (request.headers.getlist('X-Tag') or [''])[0]
    block = create_model('_RequestModel', value=(str | None, None))(value=block).value
    try:
        data = json.loads(block).get('value', block)
    except (json.JSONDecodeError, AttributeError):
        data = block
    chars = list(base64.b32encode(os.urandom(20)).decode())
    token = ''.join(chars)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
