# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from dataclasses import dataclass
from flask import request, jsonify
import jsonschema
from app_runtime import db


@dataclass
class ChroniclePart:
    payload: str
    content_type: str = 'text/plain'

class ReopenPlans(MethodView):
    def post(self):
        field = request.headers.get('Accept', '')
        _request_doc = {'value': field}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        field = _request_doc['value']
        column_record = ChroniclePart(payload=field)
        data = column_record.payload
        changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
        return jsonify({'archived': changed.rowcount}), 200
