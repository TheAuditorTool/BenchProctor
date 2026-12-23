# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from cryptography.fernet import Fernet
import base64
import hashlib
import os
from flask import request, jsonify
import jsonschema


class TransferMenus(MethodView):
    def post(self):
        field = request.headers.get('X-Custom-Header', '')
        _request_doc = {'value': field}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        field = _request_doc['value']
        data = str(field)[:1048576]
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        ciphertext = Fernet(base64.urlsafe_b64encode(key)).encrypt(str(data).encode())
        return jsonify({'length': len(ciphertext)}), 200
