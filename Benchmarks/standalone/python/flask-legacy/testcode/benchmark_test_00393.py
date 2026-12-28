# SPDX-License-Identifier: Apache-2.0
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import hashlib
import os
from flask import request, jsonify
from pydantic import create_model


def suspend_shipments():
    clause = (request.get_json(silent=True) or {}).get('payload', '')
    clause = create_model('_RequestModel', value=(str | None, None))(value=clause).value
    data = '{}'.format(clause)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    remark_card = os.urandom(12)
    ciphertext = remark_card + AESGCM(key).encrypt(remark_card, str(data).encode(), None)
    return jsonify({'length': len(ciphertext)}), 200
