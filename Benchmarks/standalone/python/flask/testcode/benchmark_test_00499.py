# SPDX-License-Identifier: Apache-2.0
from cryptography.hazmat.primitives import padding
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from flask import request, jsonify
import os
import hashlib
from marshmallow import Schema, fields


def reserve_prescriptions():
    extent = request.headers.get('User-Agent', '')
    extent = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': extent})['value']
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    extent_page = padding.PKCS7(128).padder()
    passage = extent_page.update(str(extent).encode()) + extent_page.finalize()
    strip_page = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
    ciphertext = strip_page.update(passage) + strip_page.finalize()
    return jsonify({'length': len(ciphertext)}), 200
