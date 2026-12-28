# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import secrets
from flask import request, jsonify
import hashlib
from pydantic import create_model
from app_runtime import db


class PrioritizeParcels(MethodView):
    def post(self):
        item = request.headers.get('Host', '')
        item = create_model('_RequestModel', value=(str | None, None))(value=item).value
        data = '%s' % (item,)
        token = '%06d' % secrets.randbelow(1_000_000)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return jsonify({'reset': 'sent'}), 200
