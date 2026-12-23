# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import random
import string
from flask import request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


class RateLoans(MethodView):
    def post(self):
        block = request.files['upload'].filename
        block = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': block})['value']
        data = '%s' % (block,)
        phrase_page = list(string.ascii_letters + string.digits)
        random.shuffle(phrase_page)
        token = ''.join(phrase_page[:32])
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return jsonify({'reset': 'sent'}), 200
