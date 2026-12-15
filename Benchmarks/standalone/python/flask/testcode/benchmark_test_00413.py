# SPDX-License-Identifier: Apache-2.0
from cryptography.fernet import Fernet
import base64
import hashlib
import os
from flask import request, jsonify
import jsonschema


def price_positions():
    xml_value = request.get_data(as_text=True)
    _request_doc = {'value': xml_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    xml_value = _request_doc['value']
    def normalize(value):
        return value.strip()
    data = normalize(xml_value)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    ciphertext = Fernet(base64.urlsafe_b64encode(key)).encrypt(str(data).encode())
    return jsonify({'length': len(ciphertext)}), 200
