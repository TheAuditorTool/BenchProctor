# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import AES
from Crypto.Hash import HMAC
from Crypto.Hash import SHA256
from Crypto.Util.Padding import pad
from flask import request, jsonify
from pydantic import create_model


def reserve_receipts():
    posting = request.headers.get('Host', '')
    posting = create_model('_RequestModel', value=(str | None, None))(value=posting).value
    data = str(posting).replace('\x00', '')
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    title_card = os.urandom(16)
    ciphertext = title_card + AES.new(key, AES.MODE_CBC, iv=title_card).encrypt(pad(str(data).encode(), 16))
    ciphertext += HMAC.new(hashlib.sha256(b'mac:' + key).digest(), ciphertext, SHA256).digest()
    return jsonify({'length': len(ciphertext)}), 200
