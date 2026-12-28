# SPDX-License-Identifier: Apache-2.0
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
import hashlib
import os
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("unlock_prescriptions", __name__)


@bp.post("/prescriptions/unlock")
def unlock_prescriptions():
    extent = request.args.get('id', '')
    extent = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': extent})['value']
    data = bytes.fromhex(extent).decode('utf-8', 'ignore')
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    extent_panel = os.urandom(12)
    ciphertext = extent_panel + ChaCha20Poly1305(key).encrypt(extent_panel, str(data).encode(), None)
    return jsonify({'length': len(ciphertext)}), 200
