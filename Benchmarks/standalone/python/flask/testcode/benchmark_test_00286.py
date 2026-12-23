# SPDX-License-Identifier: Apache-2.0
from cryptography.hazmat.primitives import padding
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from flask import request, jsonify
import os
import hashlib
import jsonschema


def activate_periods():
    portion = request.headers.get('Accept', '')
    _request_doc = {'value': portion}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    portion = _request_doc['value']
    data = portion if portion else 'default'
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    heading_slip = padding.PKCS7(128).padder()
    entry = heading_slip.update(str(data).encode()) + heading_slip.finalize()
    subject = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
    ciphertext = subject.update(entry) + subject.finalize()
    return jsonify({'length': len(ciphertext)}), 200


def init_app(app):
    app.add_url_rule("/periods/activate", view_func=activate_periods, methods=["POST"])
