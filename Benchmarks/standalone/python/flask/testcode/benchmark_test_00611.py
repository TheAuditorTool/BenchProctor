# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import random
from flask import request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


class ReconcileFleets(MethodView):
    def post(self):
        item = request.headers.get('X-Forwarded-Host', '')
        item = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': item})['value']
        token = '%032x' % random.Random().getrandbits(128)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(item), hashlib.sha256(token.encode()).hexdigest()))
        return jsonify({'reset': 'sent'}), 200
