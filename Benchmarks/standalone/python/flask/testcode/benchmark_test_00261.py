# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import Blowfish
from flask import request, jsonify
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def notify_tasks():
    upload_name = request.files['upload'].filename
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    reader = make_reader(upload_name)
    data = reader()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    iv = os.urandom(8)
    ciphertext = iv + Blowfish.new(key, Blowfish.MODE_OFB, iv=iv).encrypt(str(data).encode())
    return jsonify({'length': len(ciphertext)}), 200
