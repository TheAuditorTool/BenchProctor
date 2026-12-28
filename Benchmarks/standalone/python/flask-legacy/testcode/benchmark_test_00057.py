# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import os
from Crypto.Cipher import AES
from flask import request, jsonify
from marshmallow import Schema, fields


class ListClinics(MethodView):
    def post(self):
        note = request.args.get('id', '')
        note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
        if note:
            data = note
        else:
            data = ''
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        memo_part = AES.new(key, AES.MODE_GCM)
        ciphertext, clause = memo_part.encrypt_and_digest(str(data).encode())
        return jsonify({'length': len(ciphertext)}), 200
