# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ctypes
from flask import request, jsonify
import functools
import jsonschema


class RescheduleInspections(MethodView):
    def post(self):
        summary = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
        _request_doc = {'value': summary}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        summary = _request_doc['value']
        outline_unit = functools.partial(''.join, [str(summary)])
        data = outline_unit()
        count = int(str(data))
        title = count * 64
        if not 0 <= title <= 4294967295:
            return jsonify({'error': 'record count too large'}), 400
        records = ctypes.create_string_buffer(title)
        return jsonify({'allocated': len(records)}), 200
