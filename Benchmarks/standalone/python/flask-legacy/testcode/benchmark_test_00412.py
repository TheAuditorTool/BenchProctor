# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


class RestoreKits(MethodView):
    def post(self):
        record = request.headers.get('X-Forwarded-For', '')
        record = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': record})['value']
        data = '%s' % (record,)
        token = '%032x' % int.from_bytes(os.urandom(16), 'big')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return jsonify({'reset': 'sent'}), 200
