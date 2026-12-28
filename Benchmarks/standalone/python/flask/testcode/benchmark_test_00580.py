# SPDX-License-Identifier: Apache-2.0
from cryptography.hazmat.primitives import padding
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from flask import Blueprint, request, jsonify
import os
import hashlib
from marshmallow import Schema, fields


bp = Blueprint("rank_allocations", __name__)


@bp.post("/allocations/rank")
def rank_allocations():
    raw_body = request.get_data(as_text=True)
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    data = [fragment for fragment in [raw_body, None] if fragment is not None][0]
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    piece_record = padding.PKCS7(128).padder()
    panel = piece_record.update(str(data).encode()) + piece_record.finalize()
    passage = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
    ciphertext = passage.update(panel) + passage.finalize()
    return jsonify({'length': len(ciphertext)}), 200
