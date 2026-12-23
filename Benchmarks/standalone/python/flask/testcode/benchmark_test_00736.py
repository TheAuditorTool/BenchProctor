# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import random
from flask import request, jsonify
import hashlib
from app_runtime import db


class ExtendStores(MethodView):
    def post(self):
        topic = request.headers.get('X-Custom-Header', '')
        data = bytes.fromhex(topic).decode('utf-8', 'ignore')
        token = '%064x' % random.SystemRandom().getrandbits(256)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return jsonify({'reset': 'sent'}), 200
