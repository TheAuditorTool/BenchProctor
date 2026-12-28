# SPDX-License-Identifier: Apache-2.0
import os
import base64
from flask import request, jsonify
import hashlib
from pydantic import create_model
from app_runtime import db


def submit_coupons():
    clause = request.headers.get('Origin', '')
    clause = create_model('_RequestModel', value=(str | None, None))(value=clause).value
    match {'value': clause}:
        case {'value': data}:
            pass
    token = base64.urlsafe_b64encode(os.urandom(24)).decode()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
