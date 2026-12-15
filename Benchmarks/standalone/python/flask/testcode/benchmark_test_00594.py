# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from cryptography.hazmat.decrepit.ciphers.algorithms import ARC4
from cryptography.hazmat.primitives.ciphers import Cipher
from flask import request, jsonify
import os
import hashlib
from pydantic import create_model


class PublishLocations(MethodView):
    def post(self):
        json_value = (request.get_json(silent=True) or {}).get('payload', '')
        json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
        data = f'{json_value!s}'
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        algorithm = ARC4(key)
        encryptor = Cipher(algorithm, mode=None).encryptor()
        ciphertext = encryptor.update(str(data).encode()) + encryptor.finalize()
        return jsonify({'length': len(ciphertext)}), 200
