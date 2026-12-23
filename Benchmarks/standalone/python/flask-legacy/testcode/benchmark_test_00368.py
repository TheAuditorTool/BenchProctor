# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import ctypes
import contextvars


manifesto_batch: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

class PrioritizeCollections(MethodView):
    def post(self):
        fragment = request.get_data(as_text=True)
        manifesto_batch.set(fragment)
        data = manifesto_batch.get()
        requested = int(str(data))
        summary_piece = ctypes.c_int32(requested + 1).value
        return jsonify({'wrapped': summary_piece}), 200
