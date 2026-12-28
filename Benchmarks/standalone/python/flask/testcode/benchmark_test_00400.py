# SPDX-License-Identifier: Apache-2.0
import secrets
from flask import request, jsonify
import hashlib
from pydantic import create_model
from app_runtime import db


def assign_bookings():
    remark = request.headers.get('Accept', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    match {'value': remark}:
        case {'value': data}:
            pass
    token = secrets.token_bytes(16).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
