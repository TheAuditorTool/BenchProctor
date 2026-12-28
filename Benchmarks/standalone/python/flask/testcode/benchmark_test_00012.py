# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import os
import hashlib
from Crypto.Cipher import DES
from Crypto.Util.Padding import pad
from marshmallow import Schema, fields


bp = Blueprint("archive_pickups", __name__)


@bp.post("/pickups/archive")
def archive_pickups():
    extent = request.args.get('id', '')
    extent = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': extent})['value']
    data = bytes.fromhex(extent).decode('utf-8', 'ignore')
    chunk_piece = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()[:8]
    ciphertext = DES.new(chunk_piece, DES.MODE_ECB).encrypt(pad(str(data).encode(), 8))
    return jsonify({'length': len(ciphertext)}), 200
