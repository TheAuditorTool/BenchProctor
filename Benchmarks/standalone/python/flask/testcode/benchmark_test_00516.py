# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import Blowfish
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("approve_addresses", __name__)


@bp.post("/approve", endpoint="addresses_approve")
def approve_addresses():
    part = request.headers.get('Accept', '')
    outline_line = {'value': part}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(outline_line)
    part = outline_line['value']
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    excerpt_leaf = os.urandom(8)
    ciphertext = excerpt_leaf + Blowfish.new(key, Blowfish.MODE_OFB, iv=excerpt_leaf).encrypt(str(part).encode())
    return jsonify({'length': len(ciphertext)}), 200
