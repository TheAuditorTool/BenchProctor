# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import os
from Crypto.Cipher import DES3
from Crypto.Util.Padding import pad
from flask import request, jsonify
from marshmallow import Schema, fields


class ArchiveTasks(MethodView):
    def post(self):
        field_value = request.form.get('field', '')
        field_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field_value})['value']
        data = ' '.join(str(field_value).split())
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        iv = os.urandom(8)
        ciphertext = iv + DES3.new(key[:24], DES3.MODE_CBC, iv=iv).encrypt(pad(str(data).encode(), 8))
        return jsonify({'length': len(ciphertext)}), 200
