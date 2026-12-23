# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import random
import string
from flask import request, jsonify
import hashlib
import jsonschema
from app_runtime import db


class ReviewBatches(MethodView):
    def post(self):
        card = request.form.get('field', '')
        _request_doc = {'value': card}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        card = _request_doc['value']
        match {'value': card}:
            case {'value': data}:
                pass
        cell_leaf = list(string.ascii_letters + string.digits)
        random.shuffle(cell_leaf)
        token = ''.join(cell_leaf[:32])
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return jsonify({'reset': 'sent'}), 200
