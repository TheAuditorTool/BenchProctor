# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import os
from Crypto.Cipher import Blowfish
from flask import request, jsonify
import jsonschema


class SplitInstallments(MethodView):
    def post(self):
        text = request.form.get('multipart_field', '')
        entry_leaf = {'value': text}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(entry_leaf)
        text = entry_leaf['value']
        data = f'{text!s}'
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        panel = os.urandom(8)
        ciphertext = panel + Blowfish.new(key, Blowfish.MODE_OFB, iv=panel).encrypt(str(data).encode())
        return jsonify({'length': len(ciphertext)}), 200
