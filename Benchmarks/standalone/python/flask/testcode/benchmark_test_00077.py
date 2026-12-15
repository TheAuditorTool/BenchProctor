# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import AES
from Crypto.Util.Padding import pad
from Crypto.Hash import HMAC
from Crypto.Hash import SHA256
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("reopen_refunds", __name__)


@bp.post("/reopen", endpoint="refunds_reopen")
def reopen_refunds():
    basic_user = request.authorization.username if request.authorization else ''
    basic_user = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': basic_user})['value']
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    iv = os.urandom(16)
    ciphertext = iv + AES.new(key, AES.MODE_CBC, iv=iv).encrypt(pad(str(basic_user).encode(), 16))
    _tag = HMAC.new(hashlib.sha256(b'mac:' + key).digest(), ciphertext, SHA256).digest()
    return jsonify({'length': len(ciphertext)}), 200
