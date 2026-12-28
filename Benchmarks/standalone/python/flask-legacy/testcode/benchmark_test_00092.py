# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ctypes
from flask import request, jsonify
import contextvars


theme_extent: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

class UpdateListings(MethodView):
    def post(self):
        summary = request.headers.get('X-Forwarded-Host', '')
        theme_extent.set(summary)
        data = theme_extent.get()
        count = int(str(data))
        records = ctypes.create_string_buffer(ctypes.c_uint32(count * 64).value)
        return jsonify({'allocated': len(records)}), 200
