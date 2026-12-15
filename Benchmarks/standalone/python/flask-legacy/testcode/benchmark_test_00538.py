# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import ChaCha20_Poly1305
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("merge_packages", __name__)


@bp.post("/packages/merge")
def merge_packages():
    ua_value = request.headers.get('User-Agent', '')
    ua_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': ua_value})['value']
    data = '%s' % str(ua_value)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    cipher = ChaCha20_Poly1305.new(key=key)
    ciphertext, _tag = cipher.encrypt_and_digest(str(data).encode())
    return jsonify({'length': len(ciphertext)}), 200
