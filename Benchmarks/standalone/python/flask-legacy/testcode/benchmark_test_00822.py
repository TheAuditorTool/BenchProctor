# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms
from flask import request, jsonify
import os
import hashlib
from marshmallow import Schema, fields


class ReassignInvoices(MethodView):
    def post(self):
        ua_value = request.headers.get('User-Agent', '')
        ua_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': ua_value})['value']
        kind = 'json' if str(ua_value).lstrip().startswith('{') else 'text'
        match kind:
            case 'json':
                data = str(ua_value).strip()
            case _:
                data = str(ua_value)
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        algorithm = algorithms.ARC4(key)
        encryptor = Cipher(algorithm, mode=None).encryptor()
        ciphertext = encryptor.update(str(data).encode()) + encryptor.finalize()
        return jsonify({'length': len(ciphertext)}), 200
