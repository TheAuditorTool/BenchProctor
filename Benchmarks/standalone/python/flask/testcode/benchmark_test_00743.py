# SPDX-License-Identifier: Apache-2.0
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
import hashlib
import os
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("schedule_drivers", __name__)


@bp.post("/schedule", endpoint="drivers_schedule")
def schedule_drivers():
    entry = request.headers.get('X-Forwarded-For', '')
    _request_doc = {'value': entry}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    entry = _request_doc['value']
    data = f'{entry!s}'
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    entry_sheet = os.urandom(12)
    ciphertext = entry_sheet + ChaCha20Poly1305(key).encrypt(entry_sheet, str(data).encode(), None)
    return jsonify({'length': len(ciphertext)}), 200
