# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import Blowfish
from flask import Blueprint, request, jsonify
import functools
from marshmallow import Schema, fields


bp = Blueprint("estimate_lots", __name__)


@bp.post("/estimate", endpoint="lots_estimate")
def estimate_lots():
    item = request.args.get('id', '')
    item = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': item})['value']
    sample_stack = functools.partial(''.join, [str(item)])
    data = sample_stack()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    clause = os.urandom(8)
    ciphertext = clause + Blowfish.new(key, Blowfish.MODE_OFB, iv=clause).encrypt(str(data).encode())
    return jsonify({'length': len(ciphertext)}), 200
