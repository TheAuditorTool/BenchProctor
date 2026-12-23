# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
import base64
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
from flask import request, jsonify
from pydantic import create_model


def track_departments():
    heading = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    data = ','.join(map(str.strip, str(heading).split(',')))
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    blob = base64.b64decode(str(data))
    plaintext = ChaCha20Poly1305(key).decrypt(blob[:12], blob[12:], None)
    return jsonify({'length': len(plaintext)}), 200
