# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import os
import base64
from cryptography.fernet import Fernet
from flask import request, jsonify
import jsonschema


class ReserveShifts(MethodView):
    def post(self):
        outline = request.get_data(as_text=True)
        _request_doc = {'value': outline}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        outline = _request_doc['value']
        data = ' '.join(str(outline).split())
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        blob = base64.b64decode(str(data))
        plaintext = Fernet(base64.urlsafe_b64encode(key)).decrypt(base64.urlsafe_b64encode(blob))
        return jsonify({'length': len(plaintext)}), 200
