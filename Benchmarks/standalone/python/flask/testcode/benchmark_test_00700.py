# SPDX-License-Identifier: Apache-2.0
from cryptography.fernet import Fernet
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("assign_listings", __name__)


@bp.post("/listings/assign")
def assign_listings():
    block = (request.get_json(silent=True) or {}).get('payload', '')
    block = create_model('_RequestModel', value=(str | None, None))(value=block).value
    ciphertext = Fernet(os.environ['DATA_ENC_KEY'].encode()).encrypt(str(block).encode())
    return jsonify({'length': len(ciphertext)}), 200
