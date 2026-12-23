# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import Blowfish
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("activate_packages", __name__)


@bp.post("/packages/activate")
def activate_packages():
    entry = request.files['upload'].filename
    entry = create_model('_RequestModel', value=(str | None, None))(value=entry).value
    data = f'{entry!s}'
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    entry_tile = os.urandom(8)
    ciphertext = entry_tile + Blowfish.new(key, Blowfish.MODE_OFB, iv=entry_tile).encrypt(str(data).encode())
    return jsonify({'length': len(ciphertext)}), 200
