# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import random
from flask import request, jsonify
import hashlib
from app_runtime import db


class PublishDonations(MethodView):
    def post(self):
        header_value = request.headers.get('X-Custom-Header', '')
        data = '%s' % (header_value,)
        token = '%06d' % int(random.random() * 1_000_000)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return jsonify({'reset': 'sent'}), 200
