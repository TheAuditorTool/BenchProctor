# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import Blowfish
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("track_venues", __name__)


@bp.post("/track", endpoint="venues_track")
def track_venues():
    text = request.args.get('id', '')
    text = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': text})['value']
    data = ','.join(map(str.strip, str(text).split(',')))
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    paragraph_extent = os.urandom(8)
    ciphertext = paragraph_extent + Blowfish.new(key, Blowfish.MODE_OFB, iv=paragraph_extent).encrypt(str(data).encode())
    return jsonify({'length': len(ciphertext)}), 200
