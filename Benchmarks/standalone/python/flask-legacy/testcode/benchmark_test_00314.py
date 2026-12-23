# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import os
from Crypto.Cipher import Blowfish
from flask import request, jsonify
import jsonschema
import contextvars


variant_row: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

class PinTenants(MethodView):
    def post(self):
        field = request.get_data(as_text=True)
        _request_doc = {'value': field}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        field = _request_doc['value']
        variant_row.set(field)
        data = variant_row.get()
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        item_line = os.urandom(8)
        ciphertext = item_line + Blowfish.new(key, Blowfish.MODE_OFB, iv=item_line).encrypt(str(data).encode())
        return jsonify({'length': len(ciphertext)}), 200
