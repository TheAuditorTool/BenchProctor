# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import request, jsonify
import hashlib
from app_runtime import db


class SettleVehicles(MethodView):
    def post(self):
        ua_value = request.headers.get('User-Agent', '')
        data = ','.join(map(str.strip, str(ua_value).split(',')))
        token = '%06d' % (int.from_bytes(os.urandom(8), 'big') % 1_000_000)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return jsonify({'reset': 'sent'}), 200
