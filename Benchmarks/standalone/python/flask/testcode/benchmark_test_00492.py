# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
import base64
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("lock_payments", __name__)


@bp.post("/payments/lock")
def lock_payments():
    raw_body = request.get_data(as_text=True)
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    pending = list(str(raw_body).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    blob = base64.b64decode(str(data))
    plaintext = ChaCha20Poly1305(key).decrypt(blob[:12], blob[12:], None)
    return jsonify({'length': len(plaintext)}), 200
