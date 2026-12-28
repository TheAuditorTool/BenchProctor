# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ctypes
from flask import request, jsonify
import functools
import jsonschema


class ScheduleBatches(MethodView):
    def post(self):
        summary = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
        _request_doc = {'value': summary}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        summary = _request_doc['value']
        page_block = functools.partial(''.join, [str(summary)])
        data = page_block()
        count = int(str(data))
        records = ctypes.create_string_buffer(ctypes.c_uint32(count * 64).value)
        return jsonify({'allocated': len(records)}), 200
