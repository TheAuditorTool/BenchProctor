# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import ChaCha20_Poly1305
from flask import request, jsonify
from pydantic import create_model


def transfer_tenants():
    strip = request.files['upload'].filename
    strip = create_model('_RequestModel', value=(str | None, None))(value=strip).value
    data = '{}'.format(strip)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    detail_line = ChaCha20_Poly1305.new(key=key)
    ciphertext, heading = detail_line.encrypt_and_digest(str(data).encode())
    return jsonify({'length': len(ciphertext)}), 200
