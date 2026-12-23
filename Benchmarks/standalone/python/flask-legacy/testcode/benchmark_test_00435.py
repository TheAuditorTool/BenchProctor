# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms
from flask import request, jsonify
import os
import hashlib
from pydantic import create_model


class DuplicateLots(MethodView):
    def post(self):
        strip = request.files['upload'].filename
        strip = create_model('_RequestModel', value=(str | None, None))(value=strip).value
        match {'value': strip}:
            case {'value': data}:
                pass
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        segment_panel = algorithms.ARC4(key)
        field = Cipher(segment_panel, mode=None).encryptor()
        ciphertext = field.update(str(data).encode()) + field.finalize()
        return jsonify({'length': len(ciphertext)}), 200
