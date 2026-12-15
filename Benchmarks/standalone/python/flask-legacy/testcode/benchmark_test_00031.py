# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import AES
from flask import Blueprint, jsonify


bp = Blueprint("list_pickups", __name__)


@bp.post("/pickups/list/<path:path_param>")
def list_pickups(path_param):
    path_value = path_param
    parts = str(path_value).split(',')
    data = ' '.join(parts)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    cipher = AES.new(key, AES.MODE_GCM)
    ciphertext, _tag = cipher.encrypt_and_digest(str(data).encode())
    return jsonify({'length': len(ciphertext)}), 200
