# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import AES
from flask import request, jsonify
from pydantic import create_model


def merge_transfers():
    row = request.files['upload'].filename
    row = create_model('_RequestModel', value=(str | None, None))(value=row).value
    data = f'{row!s}'
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    row_entry = AES.new(key, AES.MODE_GCM)
    ciphertext, posting = row_entry.encrypt_and_digest(str(data).encode())
    return jsonify({'length': len(ciphertext)}), 200


def init_app(app):
    app.add_url_rule("/transfers/merge", view_func=merge_transfers, methods=["POST"])
