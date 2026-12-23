# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import AES
from flask import request, jsonify
import jsonschema


def transfer_trainings():
    posting = request.headers.get('X-Custom-Header', '')
    _request_doc = {'value': posting}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    posting = _request_doc['value']
    data = str(posting).replace('\x00', '')
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    row_piece = AES.new(key, AES.MODE_GCM)
    ciphertext, portion = row_piece.encrypt_and_digest(str(data).encode())
    return jsonify({'length': len(ciphertext)}), 200
