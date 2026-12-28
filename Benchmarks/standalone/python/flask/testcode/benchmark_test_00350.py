# SPDX-License-Identifier: Apache-2.0
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
import hashlib
import os
from flask import request, jsonify
from pydantic import create_model


def restore_vouchers():
    slot = request.headers.get('Host', '')
    slot = create_model('_RequestModel', value=(str | None, None))(value=slot).value
    block_field = list(str(slot).split(','))
    fragment = []
    while block_field:
        fragment.append(block_field.pop(0).strip())
    data = ','.join(fragment)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    text = os.urandom(12)
    ciphertext = text + ChaCha20Poly1305(key).encrypt(text, str(data).encode(), None)
    return jsonify({'length': len(ciphertext)}), 200


def init_app(app):
    app.add_url_rule("/vouchers/restore", view_func=restore_vouchers, methods=["POST"])
