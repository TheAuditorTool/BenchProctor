# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import random
from flask import request, jsonify
import hashlib
from app_runtime import db


class DuplicateBudgets(MethodView):
    def post(self):
        ua_value = request.headers.get('User-Agent', '')
        def normalize(value):
            return value.strip()
        data = normalize(ua_value)
        token = '%032x' % random.getrandbits(128)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return jsonify({'reset': 'sent'}), 200
