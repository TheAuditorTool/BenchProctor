# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import random
import string
from flask import request, jsonify
import hashlib
import jsonschema
from app_runtime import db


class NotifyDonations(MethodView):
    def post(self):
        quote = request.headers.get('Referer', '')
        _request_doc = {'value': quote}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        quote = _request_doc['value']
        match {'value': quote}:
            case {'value': data}:
                pass
        piece_unit = random.SystemRandom().choices(string.ascii_letters + string.digits, k=32)
        token = ''.join(piece_unit)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return jsonify({'reset': 'sent'}), 200
