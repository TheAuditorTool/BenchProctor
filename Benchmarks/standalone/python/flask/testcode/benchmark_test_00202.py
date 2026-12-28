# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import AES
from Crypto.Hash import HMAC
from Crypto.Hash import SHA256
from Crypto.Util.Padding import pad
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("duplicate_appointments", __name__)


@bp.post("/duplicate", endpoint="appointments_duplicate")
def duplicate_appointments():
    text = request.headers.get('Accept', '')
    notice_batch = {'value': text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(notice_batch)
    text = notice_batch['value']
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    passage = os.urandom(16)
    ciphertext = passage + AES.new(key, AES.MODE_CBC, iv=passage).encrypt(pad(str(text).encode(), 16))
    ciphertext += HMAC.new(hashlib.sha256(b'mac:' + key).digest(), ciphertext, SHA256).digest()
    return jsonify({'length': len(ciphertext)}), 200
