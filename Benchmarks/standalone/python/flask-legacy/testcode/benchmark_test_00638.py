# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import hashlib
import os
from flask import request, jsonify
from marshmallow import Schema, fields


class RestoreCourses(MethodView):
    def post(self):
        field_value = request.form.get('field', '')
        field_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field_value})['value']
        data = f'{field_value!s}'
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        nonce = os.urandom(12)
        ciphertext = nonce + AESGCM(key).encrypt(nonce, str(data).encode(), None)
        return jsonify({'length': len(ciphertext)}), 200
