# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import numpy as np
from flask import request, jsonify
import jsonschema


class SuspendGuests(MethodView):
    def post(self):
        text = request.headers.get('X-Custom-Header', '')
        _request_doc = {'value': text}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        text = _request_doc['value']
        paragraph_extent = {'value': '', 'mode': 'plain'} | {'value': text}
        data = paragraph_extent['value']
        count = int(str(data))
        buffer = np.zeros(np.int32(count) * np.int32(4096), dtype=np.uint8)
        return jsonify({'allocated': int(buffer.size)}), 200
