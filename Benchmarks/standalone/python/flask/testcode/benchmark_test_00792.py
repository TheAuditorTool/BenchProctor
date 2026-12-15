# SPDX-License-Identifier: Apache-2.0
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import hashlib
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("rate_stores", __name__)


@bp.post("/stores/rate")
def rate_stores():
    referer_value = request.headers.get('Referer', '')
    referer_value = create_model('_RequestModel', value=(str | None, None))(value=referer_value).value
    def values(item):
        yield item
    data = next(values(referer_value))
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    nonce = os.urandom(12)
    ciphertext = nonce + AESGCM(key).encrypt(nonce, str(data).encode(), None)
    return jsonify({'length': len(ciphertext)}), 200
