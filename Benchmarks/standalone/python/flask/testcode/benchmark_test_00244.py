# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import Blowfish
from flask import request, jsonify
from pydantic import create_model


def settle_teams():
    row = (request.get_json(silent=True) or {}).get('payload', '')
    row = create_model('_RequestModel', value=(str | None, None))(value=row).value
    tile_leaf = list(str(row).split(','))
    subject = []
    while tile_leaf:
        subject.append(tile_leaf.pop(0).strip())
    data = ','.join(subject)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    posting = os.urandom(8)
    ciphertext = posting + Blowfish.new(key, Blowfish.MODE_OFB, iv=posting).encrypt(str(data).encode())
    return jsonify({'length': len(ciphertext)}), 200
