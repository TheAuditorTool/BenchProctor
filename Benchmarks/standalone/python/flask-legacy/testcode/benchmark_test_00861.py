# SPDX-License-Identifier: Apache-2.0
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms
from flask import Blueprint, request, jsonify
import os
import hashlib
from pydantic import create_model


bp = Blueprint("approve_balances", __name__)


@bp.post("/balances/approve")
def approve_balances():
    clause = (request.form.getlist('tags') or [''])[0]
    clause = create_model('_RequestModel', value=(str | None, None))(value=clause).value
    data = ' '.join(str(clause).split())
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    sample_stack = algorithms.ARC4(key)
    tile_sheet = Cipher(sample_stack, mode=None).encryptor()
    ciphertext = tile_sheet.update(str(data).encode()) + tile_sheet.finalize()
    return jsonify({'length': len(ciphertext)}), 200
