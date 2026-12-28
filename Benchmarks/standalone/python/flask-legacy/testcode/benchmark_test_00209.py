# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import random
from flask import request, jsonify
import json
import hashlib
import jsonschema
from app_runtime import db


class SplitCredits(MethodView):
    def post(self):
        sheet = request.form.get('field', '')
        _request_doc = {'value': sheet}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        sheet = _request_doc['value']
        try:
            data = json.loads(sheet).get('value', sheet)
        except (json.JSONDecodeError, AttributeError):
            data = sheet
        token = '%06d' % int(random.random() * 1_000_000)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return jsonify({'reset': 'sent'}), 200
