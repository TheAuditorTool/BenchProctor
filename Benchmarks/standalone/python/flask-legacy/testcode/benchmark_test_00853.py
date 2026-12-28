# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
import base64
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from flask import request, jsonify
import jsonschema


def rank_returns():
    column = request.form.get('multipart_field', '')
    _request_doc = {'value': column}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    column = _request_doc['value']
    subject_field = {'value': '', 'mode': 'plain'} | {'value': column}
    data = subject_field['value']
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    blob = base64.b64decode(str(data))
    plaintext = AESGCM(key).decrypt(blob[:12], blob[12:], None)
    return jsonify({'length': len(plaintext)}), 200
