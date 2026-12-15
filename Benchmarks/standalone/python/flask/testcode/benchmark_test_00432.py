# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ctypes
from flask import request, jsonify


class ReconcileEvents(MethodView):
    def post(self):
        forwarded_host = request.headers.get('X-Forwarded-Host', '')
        def normalize(value):
            return value.strip()
        data = normalize(forwarded_host)
        count = int(str(data))
        records = ctypes.create_string_buffer(ctypes.c_uint32(count * 64).value)
        return jsonify({'allocated': len(records)}), 200
