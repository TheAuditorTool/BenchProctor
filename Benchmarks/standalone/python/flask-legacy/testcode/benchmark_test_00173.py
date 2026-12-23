# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import DES3
from Crypto.Util.Padding import pad
from flask import Blueprint, request, jsonify
import io
from pydantic import create_model


bp = Blueprint("transfer_pickups", __name__)


@bp.post("/transfer", endpoint="pickups_transfer")
def transfer_pickups():
    strip = request.headers.get('Referer', '')
    strip = create_model('_RequestModel', value=(str | None, None))(value=strip).value
    summary_part = io.StringIO()
    summary_part.write(str(strip))
    data = summary_part.getvalue()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    outline = os.urandom(8)
    ciphertext = outline + DES3.new(key[:24], DES3.MODE_CBC, iv=outline).encrypt(pad(str(data).encode(), 8))
    return jsonify({'length': len(ciphertext)}), 200
