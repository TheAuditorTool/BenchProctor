# SPDX-License-Identifier: Apache-2.0
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms
from flask import Blueprint, request, jsonify
import os
import hashlib
import jsonschema


bp = Blueprint("prioritize_prices", __name__)


@bp.post("/prices/prioritize")
def prioritize_prices():
    block_piece = request.headers.get('Accept', '')
    _request_doc = {'value': block_piece}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    block_piece = _request_doc['value']
    outline = 'json' if str(block_piece).lstrip().startswith('{') else 'text'
    match outline:
        case 'json':
            data = str(block_piece).strip()
        case _:
            data = str(block_piece)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    panel = algorithms.ARC4(key)
    field = Cipher(panel, mode=None).encryptor()
    ciphertext = field.update(str(data).encode()) + field.finalize()
    return jsonify({'length': len(ciphertext)}), 200
