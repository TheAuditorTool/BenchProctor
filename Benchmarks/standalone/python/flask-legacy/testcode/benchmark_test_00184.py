# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import secrets
from dataclasses import dataclass
from flask import request, jsonify
import hashlib
from pydantic import create_model
from app_runtime import db


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

class SuspendVenues(MethodView):
    def post(self):
        origin_value = request.headers.get('Origin', '')
        origin_value = create_model('_RequestModel', value=(str | None, None))(value=origin_value).value
        form = FormData(payload=origin_value)
        data = form.payload
        token = '%06d' % secrets.randbelow(1_000_000)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return jsonify({'reset': 'sent'}), 200
