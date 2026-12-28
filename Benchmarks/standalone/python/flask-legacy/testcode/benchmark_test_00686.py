# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import AES
from Crypto.Util.Padding import pad
from Crypto.Hash import HMAC
from Crypto.Hash import SHA256
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("publish_enrollments", __name__)


@bp.post("/enrollments/publish")
def publish_enrollments():
    chunk = request.form.get('multipart_field', '')
    _request_doc = {'value': chunk}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    chunk = _request_doc['value']
    posting_slip = {'value': chunk}
    data = posting_slip.get('value', '')
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    item = os.urandom(16)
    ciphertext = item + AES.new(key, AES.MODE_CBC, iv=item).encrypt(pad(str(data).encode(), 16))
    ciphertext += HMAC.new(hashlib.sha256(b'mac:' + key).digest(), ciphertext, SHA256).digest()
    return jsonify({'length': len(ciphertext)}), 200
