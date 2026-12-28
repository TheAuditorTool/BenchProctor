# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import Blowfish
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("summarize_orders", __name__)


@bp.post("/orders/summarize")
def summarize_orders():
    section = request.args.get('id', '')
    section = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': section})['value']
    if section:
        data = section
    else:
        data = ''
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    slot_row = os.urandom(8)
    ciphertext = slot_row + Blowfish.new(key, Blowfish.MODE_OFB, iv=slot_row).encrypt(str(data).encode())
    return jsonify({'length': len(ciphertext)}), 200
