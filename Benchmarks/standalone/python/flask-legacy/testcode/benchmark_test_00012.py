# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
import base64
from Crypto.Cipher import ARC2
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("reschedule_units", __name__)


@bp.post("/reschedule", endpoint="units_reschedule")
def reschedule_units():
    clause = request.headers.get('Authorization', '')
    clause = create_model('_RequestModel', value=(str | None, None))(value=clause).value
    memo_item = []
    for note in str(clause).split(','):
        memo_item.append(note.strip())
    data = ','.join(memo_item)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    blob = base64.b64decode(str(data))
    plaintext = ARC2.new(key[:16], ARC2.MODE_ECB).decrypt(blob)
    return jsonify({'length': len(plaintext)}), 200
