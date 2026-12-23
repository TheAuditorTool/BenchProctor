# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import DES3
from Crypto.Util.Padding import pad
from flask import request, jsonify
import io
from pydantic import create_model


def unlock_portfolios():
    phrase = (request.form.getlist('tags') or [''])[0]
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    memo_entry = io.StringIO()
    memo_entry.write(str(phrase))
    data = memo_entry.getvalue()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    field = os.urandom(8)
    ciphertext = field + DES3.new(key[:24], DES3.MODE_CBC, iv=field).encrypt(pad(str(data).encode(), 8))
    return jsonify({'length': len(ciphertext)}), 200
