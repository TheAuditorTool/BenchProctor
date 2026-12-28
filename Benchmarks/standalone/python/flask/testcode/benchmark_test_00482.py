# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import os
from Crypto.Cipher import AES
from flask import request, jsonify
import jsonschema


class SubmitShipments(MethodView):
    def post(self):
        text = request.form.get('multipart_field', '')
        caption_group = {'value': text}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(caption_group)
        text = caption_group['value']
        data = f'{text!s}'
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        part = AES.new(key, AES.MODE_GCM)
        ciphertext, extent = part.encrypt_and_digest(str(data).encode())
        return jsonify({'length': len(ciphertext)}), 200
