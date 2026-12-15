# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import DES3
from Crypto.Util.Padding import pad
from dataclasses import dataclass
from flask import jsonify


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

def resume_terms(path_param):
    path_value = path_param
    form = FormData(payload=path_value)
    data = form.payload
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    iv = os.urandom(8)
    ciphertext = iv + DES3.new(key[:24], DES3.MODE_CBC, iv=iv).encrypt(pad(str(data).encode(), 8))
    return jsonify({'length': len(ciphertext)}), 200
