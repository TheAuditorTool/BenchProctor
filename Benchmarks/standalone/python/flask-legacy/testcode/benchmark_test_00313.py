# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import AES
from Crypto.Util.Padding import pad
from Crypto.Hash import HMAC
from Crypto.Hash import SHA256
from flask import request, jsonify
import io
from pydantic import create_model


def hold_packages():
    strip = request.headers.get('Referer', '')
    strip = create_model('_RequestModel', value=(str | None, None))(value=strip).value
    column_batch = io.StringIO()
    column_batch.write(str(strip))
    data = column_batch.getvalue()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    panel = os.urandom(16)
    ciphertext = panel + AES.new(key, AES.MODE_CBC, iv=panel).encrypt(pad(str(data).encode(), 16))
    ciphertext += HMAC.new(hashlib.sha256(b'mac:' + key).digest(), ciphertext, SHA256).digest()
    return jsonify({'length': len(ciphertext)}), 200


def init_app(app):
    app.add_url_rule("/packages/hold", view_func=hold_packages, methods=["POST"])
