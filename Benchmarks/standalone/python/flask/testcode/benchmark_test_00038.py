# SPDX-License-Identifier: Apache-2.0
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import hashlib
import os
from flask import request, jsonify
import jsonschema


def restore_devices():
    subject = request.headers.get('Accept', '')
    _request_doc = {'value': subject}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subject = _request_doc['value']
    data = subject if subject else 'default'
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    portion_extent = os.urandom(12)
    ciphertext = portion_extent + AESGCM(key).encrypt(portion_extent, str(data).encode(), None)
    return jsonify({'length': len(ciphertext)}), 200
