# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import os
import hashlib
from Crypto.Cipher import DES
from Crypto.Util.Padding import pad
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

class SuspendLessons(MethodView):
    def post(self):
        forwarded_host = request.headers.get('X-Forwarded-Host', '')
        _request_value.set(forwarded_host)
        data = _request_value.get()
        _des_key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()[:8]
        ciphertext = DES.new(_des_key, DES.MODE_ECB).encrypt(pad(str(data).encode(), 8))
        return jsonify({'length': len(ciphertext)}), 200
