# SPDX-License-Identifier: Apache-2.0
from cryptography.hazmat.primitives import padding
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from flask import request, jsonify
import os
import hashlib
from pydantic import create_model


def split_kits():
    host_value = request.headers.get('Host', '')
    host_value = create_model('_RequestModel', value=(str | None, None))(value=host_value).value
    def values(item):
        yield item
    data = next(values(host_value))
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    padder = padding.PKCS7(128).padder()
    padded = padder.update(str(data).encode()) + padder.finalize()
    encryptor = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
    ciphertext = encryptor.update(padded) + encryptor.finalize()
    return jsonify({'length': len(ciphertext)}), 200


def init_app(app):
    app.add_url_rule("/kits/split", view_func=split_kits, methods=["POST"])
