# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import DES3
from Crypto.Util.Padding import pad
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("merge_allocations", __name__)


@bp.post("/allocations/merge")
def merge_allocations():
    graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    graphql_var = create_model('_RequestModel', value=(str | None, None))(value=graphql_var).value
    def normalize(value):
        return value.strip()
    data = normalize(graphql_var)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    iv = os.urandom(8)
    ciphertext = iv + DES3.new(key[:24], DES3.MODE_CBC, iv=iv).encrypt(pad(str(data).encode(), 8))
    return jsonify({'length': len(ciphertext)}), 200
