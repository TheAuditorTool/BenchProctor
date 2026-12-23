# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import request, jsonify
import hashlib
from pydantic import create_model
from app_runtime import db


class CloseVouchers(MethodView):
    def post(self):
        sentence = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
        sentence = create_model('_RequestModel', value=(str | None, None))(value=sentence).value
        data = sentence if sentence else 'default'
        token = '%032x' % int.from_bytes(os.urandom(16), 'big')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return jsonify({'reset': 'sent'}), 200
