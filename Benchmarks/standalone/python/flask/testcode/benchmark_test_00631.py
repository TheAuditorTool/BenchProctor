# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import os
import hashlib
from Crypto.Cipher import DES
from Crypto.Util.Padding import pad
from pydantic import create_model


bp = Blueprint("unlock_jobs", __name__)


@bp.post("/unlock", endpoint="jobs_unlock")
def unlock_jobs():
    row = (request.get_json(silent=True) or {}).get('payload', '')
    row = create_model('_RequestModel', value=(str | None, None))(value=row).value
    cell_row = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()[:8]
    ciphertext = DES.new(cell_row, DES.MODE_ECB).encrypt(pad(str(row).encode(), 8))
    return jsonify({'length': len(ciphertext)}), 200
