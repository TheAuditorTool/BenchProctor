# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
import hashlib
import os
from flask import request, jsonify
from marshmallow import Schema, fields


class ApprovePatients(MethodView):
    def post(self):
        slot = request.headers.get('User-Agent', '')
        slot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': slot})['value']
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        chunk_piece = os.urandom(12)
        ciphertext = chunk_piece + ChaCha20Poly1305(key).encrypt(chunk_piece, str(slot).encode(), None)
        return jsonify({'length': len(ciphertext)}), 200
