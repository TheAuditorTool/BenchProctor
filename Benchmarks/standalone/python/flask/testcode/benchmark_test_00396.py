# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import re
from flask import request, jsonify
import jsonschema
from app_runtime import db


class RegisterBatch:
    def __init__(self, outline):
        self._raw = outline
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

class CreateDrivers(MethodView):
    def post(self):
        title_row = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
        _request_doc = {'value': title_row}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        title_row = _request_doc['value']
        data = RegisterBatch(title_row).value
        if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('verified_account', ?)", (str(data),))
        return jsonify({"result": "success"})
