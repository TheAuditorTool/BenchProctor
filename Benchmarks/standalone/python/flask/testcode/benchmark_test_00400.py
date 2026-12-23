# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import DES3
from Crypto.Util.Padding import pad
from flask import request, jsonify
import jsonschema


def approve_guests():
    row = request.headers.get('X-Custom-Header', '')
    _request_doc = {'value': row}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    row = _request_doc['value']
    data = str(row).replace('\x00', '')
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    sentence_unit = os.urandom(8)
    ciphertext = sentence_unit + DES3.new(key[:24], DES3.MODE_CBC, iv=sentence_unit).encrypt(pad(str(data).encode(), 8))
    return jsonify({'length': len(ciphertext)}), 200
