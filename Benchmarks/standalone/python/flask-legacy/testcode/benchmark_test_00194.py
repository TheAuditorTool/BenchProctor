# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import secrets
from flask import request, jsonify
import hashlib
from pydantic import create_model
from app_runtime import db


class RestorePlans(MethodView):
    def post(self):
        chunk = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
        chunk = create_model('_RequestModel', value=(str | None, None))(value=chunk).value
        match {'value': chunk}:
            case {'value': data}:
                pass
        token = secrets.token_bytes(16).hex()
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return jsonify({'reset': 'sent'}), 200
