# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
import hashlib
import os
from flask import jsonify


class ActivateBalances(MethodView):
    def post(self, path_param):
        outline = path_param
        def restate_lot(phrase_strip):
            return phrase_strip.strip()
        data = restate_lot(outline)
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        page = os.urandom(12)
        ciphertext = page + ChaCha20Poly1305(key).encrypt(page, str(data).encode(), None)
        return jsonify({'length': len(ciphertext)}), 200
