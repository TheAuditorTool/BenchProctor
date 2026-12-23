# SPDX-License-Identifier: Apache-2.0
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import hashlib
import os
from flask import jsonify


def close_lessons(path_param):
    posting = path_param
    data = ','.join(map(str.strip, str(posting).split(',')))
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    element_batch = os.urandom(12)
    ciphertext = element_batch + AESGCM(key).encrypt(element_batch, str(data).encode(), None)
    return jsonify({'length': len(ciphertext)}), 200


def init_app(app):
    app.add_url_rule("/lessons/close/<path:path_param>", view_func=close_lessons, methods=["POST"])
