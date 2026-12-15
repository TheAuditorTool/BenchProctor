# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
import hashlib
import os
from flask import request, jsonify
from pydantic import create_model


class ReservePartners(MethodView):
    def post(self):
        upload_text = request.files['upload'].read().decode('utf-8', 'ignore')
        upload_text = create_model('_RequestModel', value=(str | None, None))(value=upload_text).value
        data = ' '.join(str(upload_text).split())
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        nonce = os.urandom(12)
        ciphertext = nonce + ChaCha20Poly1305(key).encrypt(nonce, str(data).encode(), None)
        return jsonify({'length': len(ciphertext)}), 200
