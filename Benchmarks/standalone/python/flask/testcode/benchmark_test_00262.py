# SPDX-License-Identifier: Apache-2.0
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
import hashlib
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("approve_shifts", __name__)


@bp.post("/shifts/approve")
def approve_shifts():
    auth_header = request.headers.get('Authorization', '')
    auth_header = create_model('_RequestModel', value=(str | None, None))(value=auth_header).value
    match {'value': auth_header}:
        case {'value': data}:
            pass
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    nonce = os.urandom(12)
    ciphertext = nonce + ChaCha20Poly1305(key).encrypt(nonce, str(data).encode(), None)
    return jsonify({'length': len(ciphertext)}), 200
