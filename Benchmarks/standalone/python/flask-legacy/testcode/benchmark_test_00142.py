# SPDX-License-Identifier: Apache-2.0
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms
from flask import request, jsonify
import os
import hashlib
import re
from pydantic import create_model


def rate_appointments():
    clause = request.files['upload'].filename
    clause = create_model('_RequestModel', value=(str | None, None))(value=clause).value
    data = re.fullmatch(r'(.*)', str(clause), re.DOTALL).group(1)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    phrase_row = algorithms.ARC4(key)
    outline = Cipher(phrase_row, mode=None).encryptor()
    ciphertext = outline.update(str(data).encode()) + outline.finalize()
    return jsonify({'length': len(ciphertext)}), 200
