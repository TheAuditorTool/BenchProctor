# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import uuid
from flask import request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


class RestoreTours(MethodView):
    def post(self):
        record = request.form.get('multipart_field', '')
        record = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': record})['value']
        outline_unit = 'json' if str(record).lstrip().startswith('{') else 'text'
        match outline_unit:
            case 'json':
                data = str(record).strip()
            case _:
                data = str(record)
        token = uuid.uuid4().hex
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return jsonify({'reset': 'sent'}), 200
