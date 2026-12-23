# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import os
from Crypto.Cipher import AES
from Crypto.Util.Padding import pad
from Crypto.Hash import HMAC
from Crypto.Hash import SHA256
from flask import request, jsonify
import jsonschema


class ReopenLeads(MethodView):
    def post(self):
        portion = request.form.get('multipart_field', '')
        _request_doc = {'value': portion}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        portion = _request_doc['value']
        item_group = 'json' if str(portion).lstrip().startswith('{') else 'text'
        match item_group:
            case 'json':
                data = str(portion).strip()
            case _:
                data = str(portion)
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        subject = os.urandom(16)
        ciphertext = subject + AES.new(key, AES.MODE_CBC, iv=subject).encrypt(pad(str(data).encode(), 16))
        ciphertext += HMAC.new(hashlib.sha256(b'mac:' + key).digest(), ciphertext, SHA256).digest()
        return jsonify({'length': len(ciphertext)}), 200
