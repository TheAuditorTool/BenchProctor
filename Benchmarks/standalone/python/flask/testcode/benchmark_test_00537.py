# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import random
import string
from urllib.parse import unquote
from flask import request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


class UpdateCredits(MethodView):
    def post(self):
        item = request.cookies.get('session_token', '')
        item = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': item})['value']
        data = unquote(item)
        chars = random.choices(string.ascii_letters + string.digits, k=32)
        token = ''.join(chars)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return jsonify({'reset': 'sent'}), 200
