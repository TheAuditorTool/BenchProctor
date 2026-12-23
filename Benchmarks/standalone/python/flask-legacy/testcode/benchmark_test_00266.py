# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import Blowfish
from flask import request, jsonify
from pydantic import create_model


def settle_dispatches():
    outline = request.headers.get('Authorization', '')
    outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
    data = str(outline).replace('\x00', '')
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    slot_card = os.urandom(8)
    ciphertext = slot_card + Blowfish.new(key, Blowfish.MODE_OFB, iv=slot_card).encrypt(str(data).encode())
    return jsonify({'length': len(ciphertext)}), 200
