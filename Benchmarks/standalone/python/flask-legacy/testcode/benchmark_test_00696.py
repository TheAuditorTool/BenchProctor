# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import AES
from Crypto.Hash import HMAC
from Crypto.Hash import SHA256
from Crypto.Util.Padding import pad
from flask import request, jsonify
from pydantic import create_model


def resume_badges():
    note = (request.headers.getlist('X-Tag') or [''])[0]
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    data = '{}'.format(note)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    element_stack = os.urandom(16)
    ciphertext = element_stack + AES.new(key, AES.MODE_CBC, iv=element_stack).encrypt(pad(str(data).encode(), 16))
    ciphertext += HMAC.new(hashlib.sha256(b'mac:' + key).digest(), ciphertext, SHA256).digest()
    return jsonify({'length': len(ciphertext)}), 200
