# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import random
from flask import request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


class PauseAddresses(MethodView):
    def post(self):
        card = request.headers.get('X-Forwarded-Host', '')
        card = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': card})['value']
        excerpt_strip = str(card).split(',')
        data = ' '.join(excerpt_strip)
        token = random.randbytes(16).hex()
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return jsonify({'reset': 'sent'}), 200
