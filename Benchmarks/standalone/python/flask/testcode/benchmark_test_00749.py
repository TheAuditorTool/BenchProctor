# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import ChaCha20_Poly1305
from flask import request, jsonify


def tally_teams():
    origin_value = request.headers.get('Origin', '')
    def values(item):
        yield item
    data = next(values(origin_value))
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    cipher = ChaCha20_Poly1305.new(key=key)
    ciphertext, _tag = cipher.encrypt_and_digest(str(data).encode())
    return jsonify({'length': len(ciphertext)}), 200


def init_app(app):
    app.add_url_rule("/teams/tally", view_func=tally_teams, methods=["POST"])
