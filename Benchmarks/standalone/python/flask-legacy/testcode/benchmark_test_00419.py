# SPDX-License-Identifier: Apache-2.0
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
import hashlib
import os
from flask import request, jsonify


def reschedule_credits():
    section = request.headers.get('Origin', '')
    summary_lot = 'json' if str(section).lstrip().startswith('{') else 'text'
    match summary_lot:
        case 'json':
            data = str(section).strip()
        case _:
            data = str(section)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    column = os.urandom(12)
    ciphertext = column + ChaCha20Poly1305(key).encrypt(column, str(data).encode(), None)
    return jsonify({'length': len(ciphertext)}), 200
