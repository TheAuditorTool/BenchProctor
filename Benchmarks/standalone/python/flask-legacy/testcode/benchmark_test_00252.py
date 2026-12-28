# SPDX-License-Identifier: Apache-2.0
from cryptography.hazmat.primitives import padding
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from flask import Blueprint, request, jsonify
import os
import hashlib
from pydantic import create_model


bp = Blueprint("review_periods", __name__)


@bp.post("/periods/review")
def review_periods():
    note = (request.get_json(silent=True) or {}).get('payload', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    data = '{}'.format(note)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    snapshot_panel = padding.PKCS7(128).padder()
    item = snapshot_panel.update(str(data).encode()) + snapshot_panel.finalize()
    phrase_card = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
    ciphertext = phrase_card.update(item) + phrase_card.finalize()
    return jsonify({'length': len(ciphertext)}), 200
