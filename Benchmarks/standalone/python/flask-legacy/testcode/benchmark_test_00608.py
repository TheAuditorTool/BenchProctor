# SPDX-License-Identifier: Apache-2.0
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import hashlib
import os
from flask import request, jsonify
from pydantic import create_model


def track_vendors():
    column = (request.headers.getlist('X-Tag') or [''])[0]
    column = create_model('_RequestModel', value=(str | None, None))(value=column).value
    part_unit = str(column).split(',')
    data = ' '.join(part_unit)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    section = os.urandom(12)
    ciphertext = section + AESGCM(key).encrypt(section, str(data).encode(), None)
    return jsonify({'length': len(ciphertext)}), 200
