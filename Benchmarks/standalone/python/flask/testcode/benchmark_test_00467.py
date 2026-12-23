# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import random
from flask import request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


class UpdateCarriers(MethodView):
    def post(self):
        sentence = request.headers.get('X-Forwarded-Host', '')
        sentence = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sentence})['value']
        memo_record = str(sentence).split(',')
        data = ' '.join(memo_record)
        token = random.SystemRandom().randbytes(16).hex()
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return jsonify({'reset': 'sent'}), 200
