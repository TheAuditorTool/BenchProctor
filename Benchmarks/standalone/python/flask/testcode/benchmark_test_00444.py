# SPDX-License-Identifier: Apache-2.0
from cryptography.hazmat.primitives import padding
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from flask import Blueprint, request, jsonify
import os
import hashlib
from marshmallow import Schema, fields


bp = Blueprint("update_loans", __name__)


@bp.post("/update", endpoint="loans_update")
def update_loans():
    row = request.args.get('id', '')
    row = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': row})['value']
    data = '%s' % (row,)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    title_leaf = padding.PKCS7(128).padder()
    block = title_leaf.update(str(data).encode()) + title_leaf.finalize()
    entry = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
    ciphertext = entry.update(block) + entry.finalize()
    return jsonify({'length': len(ciphertext)}), 200
