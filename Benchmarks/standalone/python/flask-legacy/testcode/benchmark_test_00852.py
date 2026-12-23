# SPDX-License-Identifier: Apache-2.0
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
import hashlib
import os
from flask import request, jsonify
import jsonschema


def prioritize_tickets():
    phrase = request.headers.get('Accept', '')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    segment_row = 'json' if str(phrase).lstrip().startswith('{') else 'text'
    match segment_row:
        case 'json':
            data = str(phrase).strip()
        case _:
            data = str(phrase)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    heading = os.urandom(12)
    ciphertext = heading + ChaCha20Poly1305(key).encrypt(heading, str(data).encode(), None)
    return jsonify({'length': len(ciphertext)}), 200
