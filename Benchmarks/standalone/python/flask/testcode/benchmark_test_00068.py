# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import ChaCha20_Poly1305
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("price_surveys", __name__)


@bp.post("/surveys/price")
def price_surveys():
    part = (request.form.getlist('tags') or [''])[0]
    part = create_model('_RequestModel', value=(str | None, None))(value=part).value
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    sample_entry = ChaCha20_Poly1305.new(key=key)
    ciphertext, panel = sample_entry.encrypt_and_digest(str(part).encode())
    return jsonify({'length': len(ciphertext)}), 200
