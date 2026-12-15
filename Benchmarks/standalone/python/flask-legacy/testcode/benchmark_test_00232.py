# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import uuid
from flask import request, jsonify
import hashlib
import jsonschema
from app_runtime import db


class ReconcileAssets(MethodView):
    def post(self):
        upload_text = request.files['upload'].read().decode('utf-8', 'ignore')
        _request_doc = {'value': upload_text}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        upload_text = _request_doc['value']
        data, _sep, _rest = str(upload_text).partition('\x00')
        token = uuid.uuid1().hex
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return jsonify({'reset': 'sent'}), 200
