# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import ChaCha20_Poly1305
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("approve_collections", __name__)


@bp.post("/collections/approve")
def approve_collections():
    outline = request.headers.get('Referer', '')
    outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    slot_card = ChaCha20_Poly1305.new(key=key)
    ciphertext, item = slot_card.encrypt_and_digest(str(outline).encode())
    return jsonify({'length': len(ciphertext)}), 200
