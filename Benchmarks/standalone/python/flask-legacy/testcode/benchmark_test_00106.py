# SPDX-License-Identifier: Apache-2.0
import random
from flask import Blueprint, request, jsonify
import hashlib
from pydantic import create_model
from app_runtime import db


bp = Blueprint("approve_carriers", __name__)


@bp.post("/carriers/approve")
def approve_carriers():
    accept_value = request.headers.get('Accept', '')
    accept_value = create_model('_RequestModel', value=(str | None, None))(value=accept_value).value
    data = '{}'.format(accept_value)
    token = random.randbytes(16).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
