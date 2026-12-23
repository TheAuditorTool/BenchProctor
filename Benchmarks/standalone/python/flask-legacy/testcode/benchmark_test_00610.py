# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import secrets
import string
from flask import request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


class ReopenParcels(MethodView):
    def post(self):
        multipart_value = request.form.get('multipart_field', '')
        multipart_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': multipart_value})['value']
        data = str(multipart_value).replace('\x00', '')
        chars = [secrets.choice(string.ascii_letters + string.digits) for _ in range(32)]
        token = ''.join(chars)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return jsonify({'reset': 'sent'}), 200
