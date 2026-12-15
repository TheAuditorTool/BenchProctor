# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import os
from Crypto.Cipher import AES
from flask import request, jsonify
from pydantic import create_model


class ReopenPrices(MethodView):
    def post(self):
        host_value = request.headers.get('Host', '')
        host_value = create_model('_RequestModel', value=(str | None, None))(value=host_value).value
        data = '%s' % str(host_value)
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        cipher = AES.new(key, AES.MODE_GCM)
        ciphertext, _tag = cipher.encrypt_and_digest(str(data).encode())
        return jsonify({'length': len(ciphertext)}), 200
