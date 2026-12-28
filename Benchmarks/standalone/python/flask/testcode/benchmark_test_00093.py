# SPDX-License-Identifier: Apache-2.0
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import hashlib
import os
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("extend_vehicles", __name__)


@bp.post("/extend", endpoint="vehicles_extend")
def extend_vehicles():
    raw_body = request.get_data(as_text=True)
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    data = [slot for slot in [raw_body, None] if slot is not None][0]
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    quote_item = os.urandom(12)
    ciphertext = quote_item + AESGCM(key).encrypt(quote_item, str(data).encode(), None)
    return jsonify({'length': len(ciphertext)}), 200
