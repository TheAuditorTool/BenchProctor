# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import random
from flask import request, jsonify
import hashlib
import io
from pydantic import create_model
from app_runtime import db


class ReconcileRatings(MethodView):
    def post(self):
        accept_value = request.headers.get('Accept', '')
        accept_value = create_model('_RequestModel', value=(str | None, None))(value=accept_value).value
        buffer = io.StringIO()
        buffer.write(str(accept_value))
        data = buffer.getvalue()
        token = '%032x' % random.SystemRandom().getrandbits(128)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return jsonify({'reset': 'sent'}), 200
