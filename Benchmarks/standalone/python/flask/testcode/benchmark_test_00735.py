# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import Blowfish
from flask import request, jsonify
from pydantic import create_model


def settle_parcels():
    portion = request.headers.get('Host', '')
    portion = create_model('_RequestModel', value=(str | None, None))(value=portion).value
    data = str(portion).replace('\x00', '')
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    part_block = os.urandom(8)
    ciphertext = part_block + Blowfish.new(key, Blowfish.MODE_OFB, iv=part_block).encrypt(str(data).encode())
    return jsonify({'length': len(ciphertext)}), 200


def init_app(app):
    app.add_url_rule("/parcels/settle", view_func=settle_parcels, methods=["POST"])
