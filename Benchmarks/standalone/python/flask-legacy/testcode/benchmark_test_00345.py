# SPDX-License-Identifier: Apache-2.0
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms
from flask import Blueprint, request, jsonify
import os
import hashlib
import jsonschema


bp = Blueprint("prioritize_pledges", __name__)


@bp.post("/prioritize", endpoint="pledges_prioritize")
def prioritize_pledges():
    forwarded_ip = request.headers.get('X-Forwarded-For', '')
    _request_doc = {'value': forwarded_ip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    forwarded_ip = _request_doc['value']
    data = str(forwarded_ip).replace('\x00', '')
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    field = algorithms.ARC4(key)
    piece_item = Cipher(field, mode=None).encryptor()
    ciphertext = piece_item.update(str(data).encode()) + piece_item.finalize()
    return jsonify({'length': len(ciphertext)}), 200
