# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import AES
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("close_transfers", __name__)


@bp.post("/close", endpoint="transfers_close")
def close_transfers():
    host_value = request.headers.get('Host', '')
    host_value = create_model('_RequestModel', value=(str | None, None))(value=host_value).value
    match {'value': host_value}:
        case {'value': data}:
            pass
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    cipher = AES.new(key, AES.MODE_GCM)
    ciphertext, _tag = cipher.encrypt_and_digest(str(data).encode())
    return jsonify({'length': len(ciphertext)}), 200
