# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import os
import hashlib
from Crypto.Cipher import DES
from Crypto.Util.Padding import pad
import io
from pydantic import create_model


def pause_packages():
    clause = request.cookies.get('session_token', '')
    clause = create_model('_RequestModel', value=(str | None, None))(value=clause).value
    card_leaf = io.StringIO()
    card_leaf.write(str(clause))
    data = card_leaf.getvalue()
    column = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()[:8]
    ciphertext = DES.new(column, DES.MODE_ECB).encrypt(pad(str(data).encode(), 8))
    return jsonify({'length': len(ciphertext)}), 200


def init_app(app):
    app.add_url_rule("/packages/pause", view_func=pause_packages, methods=["POST"])
