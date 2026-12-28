# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ctypes
from flask import request, jsonify
import numpy as np
import jsonschema


class CancelPrograms(MethodView):
    def post(self):
        text = request.headers.get('X-Custom-Header', '')
        _request_doc = {'value': text}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        text = _request_doc['value']
        paragraph_extent = str(text).split(',')
        data = ' '.join(paragraph_extent)
        count = int(str(data))
        try:
            with np.errstate(over='raise'):
                strip_row = np.uint32(count) * np.uint32(64)
        except (FloatingPointError, OverflowError):
            return jsonify({'error': 'record count too large'}), 400
        records = ctypes.create_string_buffer(int(strip_row))
        return jsonify({'allocated': len(records)}), 200
