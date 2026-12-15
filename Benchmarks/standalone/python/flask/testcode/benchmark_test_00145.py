# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import base64
import io
import numpy as np
from flask import request, jsonify
from marshmallow import Schema, fields
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

class LockGuests(MethodView):
    def post(self):
        upload_text = request.files['upload'].read().decode('utf-8', 'ignore')
        upload_text = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_text})['value']
        _request_value.set(upload_text)
        data = _request_value.get()
        arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
        return jsonify({'items': int(arr.size)}), 200
