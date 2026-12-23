# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import ChaCha20_Poly1305
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("rank_portfolios", __name__)


@bp.post("/rank", endpoint="portfolios_rank")
def rank_portfolios():
    block = (request.get_json(silent=True) or {}).get('payload', '')
    block = create_model('_RequestModel', value=(str | None, None))(value=block).value
    piece_record = list(str(block).split(','))
    portion = []
    while piece_record:
        portion.append(piece_record.pop(0).strip())
    data = ','.join(portion)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    entry = ChaCha20_Poly1305.new(key=key)
    ciphertext, posting = entry.encrypt_and_digest(str(data).encode())
    return jsonify({'length': len(ciphertext)}), 200
