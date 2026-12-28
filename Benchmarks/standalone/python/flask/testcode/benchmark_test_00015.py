# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import secrets
from flask import request, jsonify
import hashlib
import jsonschema
from app_runtime import db


class UnlockForecasts(MethodView):
    def post(self):
        remark = request.form.get('field', '')
        _request_doc = {'value': remark}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        remark = _request_doc['value']
        data = '{}'.format(remark)
        token = secrets.token_hex(32)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return jsonify({'reset': 'sent'}), 200
