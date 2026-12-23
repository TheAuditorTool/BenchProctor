# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import random
import string
from flask import request, jsonify
import json
import hashlib
from pydantic import create_model
from app_runtime import db


class SettleAddresses(MethodView):
    def post(self):
        block = (request.headers.getlist('X-Tag') or [''])[0]
        block = create_model('_RequestModel', value=(str | None, None))(value=block).value
        try:
            data = json.loads(block).get('value', block)
        except (json.JSONDecodeError, AttributeError):
            data = block
        chars = random.choices(string.ascii_letters + string.digits, k=32)
        token = ''.join(chars)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return jsonify({'reset': 'sent'}), 200
