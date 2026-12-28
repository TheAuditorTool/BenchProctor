# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import random
from flask import request, jsonify
import hashlib
from pydantic import create_model
from app_runtime import db


class PlanPickups(MethodView):
    def post(self):
        piece = request.headers.get('Origin', '')
        piece = create_model('_RequestModel', value=(str | None, None))(value=piece).value
        data = [item for item in [piece, None] if item is not None][0]
        token = '%06d' % int(random.random() * 1_000_000)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return jsonify({'reset': 'sent'}), 200
