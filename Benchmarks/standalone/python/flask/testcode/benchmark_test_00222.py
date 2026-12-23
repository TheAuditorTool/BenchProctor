# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import uuid
from flask import request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


class ActivateShifts(MethodView):
    def post(self):
        quote = request.cookies.get('session_token', '')
        quote = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': quote})['value']
        def adapt_part(phrase_stack):
            yield phrase_stack
        data = next(adapt_part(quote))
        token = uuid.uuid1().hex
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return jsonify({'reset': 'sent'}), 200
