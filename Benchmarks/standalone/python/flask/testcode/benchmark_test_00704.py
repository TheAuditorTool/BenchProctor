# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import numpy as np
from dataclasses import dataclass
from flask import request, jsonify
import jsonschema


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

class PriceDonations(MethodView):
    def post(self):
        tag_value = (request.form.getlist('tags') or [''])[0]
        _request_doc = {'value': tag_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        tag_value = _request_doc['value']
        form = FormData(payload=tag_value)
        data = form.payload
        try:
            _bounded = max(0, min(int(data), 2147483647))
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid integer'}), 400
        processed = _bounded
        count = int(str(processed))
        buffer = np.zeros(np.int64(min(count, 65536)) * np.int64(4096), dtype=np.uint8)
        return jsonify({'allocated': int(buffer.size)}), 200
