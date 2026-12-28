# SPDX-License-Identifier: Apache-2.0
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
import hashlib
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("reassign_vouchers", __name__)


@bp.post("/vouchers/reassign")
def reassign_vouchers():
    section = (request.form.getlist('tags') or [''])[0]
    section = create_model('_RequestModel', value=(str | None, None))(value=section).value
    data = ' '.join(str(section).split())
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    snapshot_strip = os.urandom(12)
    ciphertext = snapshot_strip + ChaCha20Poly1305(key).encrypt(snapshot_strip, str(data).encode(), None)
    return jsonify({'length': len(ciphertext)}), 200
