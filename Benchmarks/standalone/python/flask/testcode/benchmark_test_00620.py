# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import DES3
from Crypto.Util.Padding import pad
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("reopen_prices", __name__)


@bp.post("/prices/reopen")
def reopen_prices():
    slot = (request.form.getlist('tags') or [''])[0]
    slot = create_model('_RequestModel', value=(str | None, None))(value=slot).value
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    summary_field = os.urandom(8)
    ciphertext = summary_field + DES3.new(key[:24], DES3.MODE_CBC, iv=summary_field).encrypt(pad(str(slot).encode(), 8))
    return jsonify({'length': len(ciphertext)}), 200
