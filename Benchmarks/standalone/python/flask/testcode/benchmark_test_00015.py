# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import ChaCha20_Poly1305
from flask import request, jsonify
import io
from pydantic import create_model


def list_deliveries():
    upload_text = request.files['upload'].read().decode('utf-8', 'ignore')
    upload_text = create_model('_RequestModel', value=(str | None, None))(value=upload_text).value
    buffer = io.StringIO()
    buffer.write(str(upload_text))
    data = buffer.getvalue()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    cipher = ChaCha20_Poly1305.new(key=key)
    ciphertext, _tag = cipher.encrypt_and_digest(str(data).encode())
    return jsonify({'length': len(ciphertext)}), 200
