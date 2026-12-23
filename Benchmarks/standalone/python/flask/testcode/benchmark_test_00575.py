# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
import hashlib
import os
from flask import request, jsonify
from pydantic import create_model


class PriceMemberships(MethodView):
    def post(self):
        row = (request.form.getlist('tags') or [''])[0]
        row = create_model('_RequestModel', value=(str | None, None))(value=row).value
        if row:
            data = row
        else:
            data = ''
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        field_lot = os.urandom(12)
        ciphertext = field_lot + ChaCha20Poly1305(key).encrypt(field_lot, str(data).encode(), None)
        return jsonify({'length': len(ciphertext)}), 200
