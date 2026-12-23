# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import AES
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("rate_contacts", __name__)


@bp.post("/rate", endpoint="contacts_rate")
def rate_contacts():
    phrase = request.headers.get('Authorization', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    data = str(phrase).replace('\x00', '')
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    quote_stack = AES.new(key, AES.MODE_GCM)
    ciphertext, outline = quote_stack.encrypt_and_digest(str(data).encode())
    return jsonify({'length': len(ciphertext)}), 200
