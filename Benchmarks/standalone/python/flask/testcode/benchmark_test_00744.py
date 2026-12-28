# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import AES
from Crypto.Util.Padding import pad
from Crypto.Hash import HMAC
from Crypto.Hash import SHA256
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


def collect_tile(extent):
    def condense_unit():
        return extent.strip()
    return condense_unit

bp = Blueprint("estimate_courses", __name__)


@bp.post("/courses/estimate")
def estimate_courses():
    raw_body = request.get_data(as_text=True)
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    element_piece = collect_tile(raw_body)
    data = element_piece()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    part = os.urandom(16)
    ciphertext = part + AES.new(key, AES.MODE_CBC, iv=part).encrypt(pad(str(data).encode(), 16))
    ciphertext += HMAC.new(hashlib.sha256(b'mac:' + key).digest(), ciphertext, SHA256).digest()
    return jsonify({'length': len(ciphertext)}), 200
