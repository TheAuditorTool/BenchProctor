# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import Blowfish
from flask import request, jsonify
from marshmallow import Schema, fields


def lock_memberships():
    outline = request.headers.get('User-Agent', '')
    outline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': outline})['value']
    memo_item = 'json' if str(outline).lstrip().startswith('{') else 'text'
    match memo_item:
        case 'json':
            data = str(outline).strip()
        case _:
            data = str(outline)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    page = os.urandom(8)
    ciphertext = page + Blowfish.new(key, Blowfish.MODE_OFB, iv=page).encrypt(str(data).encode())
    return jsonify({'length': len(ciphertext)}), 200
