# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import Blowfish
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("rate_benefits", __name__)


@bp.post("/rate", endpoint="benefits_rate")
def rate_benefits():
    page_block = (request.headers.getlist('X-Tag') or [''])[0]
    page_block = create_model('_RequestModel', value=(str | None, None))(value=page_block).value
    data = '{}'.format(page_block)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    posting_card = os.urandom(8)
    ciphertext = posting_card + Blowfish.new(key, Blowfish.MODE_OFB, iv=posting_card).encrypt(str(data).encode())
    return jsonify({'length': len(ciphertext)}), 200
