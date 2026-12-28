# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import ChaCha20_Poly1305
from flask import Blueprint, request, jsonify
import functools
from marshmallow import Schema, fields


bp = Blueprint("notify_transfers", __name__)


@bp.post("/notify", endpoint="transfers_notify")
def notify_transfers():
    chunk = request.args.get('id', '')
    chunk = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': chunk})['value']
    card_strip = functools.partial(''.join, [str(chunk)])
    data = card_strip()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    note = ChaCha20_Poly1305.new(key=key)
    ciphertext, section = note.encrypt_and_digest(str(data).encode())
    return jsonify({'length': len(ciphertext)}), 200
