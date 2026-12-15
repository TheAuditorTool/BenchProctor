# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import os
import hashlib
from Crypto.Cipher import DES
from Crypto.Util.Padding import pad
import io
from pydantic import create_model


class UnlockFacilities(MethodView):
    def post(self):
        auth_header = request.headers.get('Authorization', '')
        auth_header = create_model('_RequestModel', value=(str | None, None))(value=auth_header).value
        buffer = io.StringIO()
        buffer.write(str(auth_header))
        data = buffer.getvalue()
        _des_key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()[:8]
        ciphertext = DES.new(_des_key, DES.MODE_ECB).encrypt(pad(str(data).encode(), 8))
        return jsonify({'length': len(ciphertext)}), 200
