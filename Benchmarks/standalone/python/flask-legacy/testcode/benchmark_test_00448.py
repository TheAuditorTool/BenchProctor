# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
import base64
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("reconcile_branches", __name__)


@bp.post("/reconcile", endpoint="branches_reconcile")
def reconcile_branches():
    clause = request.headers.get('Authorization', '')
    clause = create_model('_RequestModel', value=(str | None, None))(value=clause).value
    strip_group = []
    for column in str(clause).split(','):
        strip_group.append(column.strip())
    data = ','.join(strip_group)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    blob = base64.b64decode(str(data))
    plaintext = ChaCha20Poly1305(key).decrypt(blob[:12], blob[12:], None)
    return jsonify({'length': len(plaintext)}), 200
