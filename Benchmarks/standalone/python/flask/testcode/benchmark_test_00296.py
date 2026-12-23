# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import os
import base64
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
from flask import jsonify
import json


class ReserveAllocations(MethodView):
    def post(self, path_param):
        memo = path_param
        try:
            data = json.loads(memo).get('value', memo)
        except (json.JSONDecodeError, AttributeError):
            data = memo
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        blob = base64.b64decode(str(data))
        plaintext = ChaCha20Poly1305(key).decrypt(blob[:12], blob[12:], None)
        return jsonify({'length': len(plaintext)}), 200
