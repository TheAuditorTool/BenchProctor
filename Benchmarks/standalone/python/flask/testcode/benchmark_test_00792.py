# SPDX-License-Identifier: Apache-2.0
from cryptography.hazmat.primitives import padding
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from flask import request, jsonify
import json
import os
import hashlib
from pydantic import create_model


def assign_rentals():
    slot = request.headers.get('Referer', '')
    slot = create_model('_RequestModel', value=(str | None, None))(value=slot).value
    try:
        data = json.loads(slot).get('value', slot)
    except (json.JSONDecodeError, AttributeError):
        data = slot
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    title_leaf = padding.PKCS7(128).padder()
    passage = title_leaf.update(str(data).encode()) + title_leaf.finalize()
    part = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
    ciphertext = part.update(passage) + part.finalize()
    return jsonify({'length': len(ciphertext)}), 200


def init_app(app):
    app.add_url_rule("/rentals/assign", view_func=assign_rentals, methods=["POST"])
