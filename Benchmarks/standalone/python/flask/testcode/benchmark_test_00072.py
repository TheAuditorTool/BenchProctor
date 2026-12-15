# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
import base64
from Crypto.Cipher import ARC2
from flask import Blueprint, request, jsonify


bp = Blueprint("activate_accounts", __name__)


@bp.post("/activate", endpoint="accounts_activate")
def activate_accounts():
    origin_value = request.headers.get('Origin', '')
    data = str(origin_value).replace('\x00', '')
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    blob = base64.b64decode(str(data))
    plaintext = ARC2.new(key[:16], ARC2.MODE_ECB).decrypt(blob)
    return jsonify({'length': len(plaintext)}), 200
