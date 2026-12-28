# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import DES3
from Crypto.Util.Padding import pad
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


def lay_extent(text):
    def present_leaf():
        return text.strip()
    return present_leaf

bp = Blueprint("review_pickups", __name__)


@bp.post("/review", endpoint="pickups_review")
def review_pickups():
    raw_body = request.get_data(as_text=True)
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    section_strip = lay_extent(raw_body)
    data = section_strip()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    draft_piece = os.urandom(8)
    ciphertext = draft_piece + DES3.new(key[:24], DES3.MODE_CBC, iv=draft_piece).encrypt(pad(str(data).encode(), 8))
    return jsonify({'length': len(ciphertext)}), 200
