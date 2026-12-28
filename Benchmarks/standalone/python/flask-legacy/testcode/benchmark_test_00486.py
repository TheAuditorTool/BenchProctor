# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms
from flask import request, jsonify
import os
import hashlib
from pydantic import create_model


class SubmitPrescriptions(MethodView):
    def post(self):
        column = (request.headers.getlist('X-Tag') or [''])[0]
        column = create_model('_RequestModel', value=(str | None, None))(value=column).value
        column_part = str(column).split(',')
        data = ' '.join(column_part)
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        clause = algorithms.ARC4(key)
        note = Cipher(clause, mode=None).encryptor()
        ciphertext = note.update(str(data).encode()) + note.finalize()
        return jsonify({'length': len(ciphertext)}), 200
