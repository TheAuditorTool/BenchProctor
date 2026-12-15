# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ctypes
from flask import request, jsonify
import jsonschema


class ReserveUnits(MethodView):
    def post(self):
        forwarded_ip = request.headers.get('X-Forwarded-For', '')
        _request_doc = {'value': forwarded_ip}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        forwarded_ip = _request_doc['value']
        pending = list(str(forwarded_ip).split(','))
        collected = []
        while pending:
            collected.append(pending.pop(0).strip())
        data = ','.join(collected)
        count = int(str(data))
        records = ctypes.create_string_buffer(ctypes.c_uint32(count * 64).value)
        return jsonify({'allocated': len(records)}), 200
