# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import DES3
from Crypto.Util.Padding import pad
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("cancel_budgets", __name__)


@bp.post("/budgets/cancel")
def cancel_budgets():
    column = request.headers.get('Referer', '')
    column = create_model('_RequestModel', value=(str | None, None))(value=column).value
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    block_record = os.urandom(8)
    ciphertext = block_record + DES3.new(key[:24], DES3.MODE_CBC, iv=block_record).encrypt(pad(str(column).encode(), 8))
    return jsonify({'length': len(ciphertext)}), 200
