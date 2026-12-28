# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import random
from flask import request, jsonify
import hashlib
import jsonschema
from app_runtime import db


class RestoreBalances(MethodView):
    def post(self):
        sheet = request.authorization.username if request.authorization else ''
        _request_doc = {'value': sheet}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        sheet = _request_doc['value']
        data = str(sheet)[:1048576]
        token = '%032x' % random.getrandbits(128)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return jsonify({'reset': 'sent'}), 200
