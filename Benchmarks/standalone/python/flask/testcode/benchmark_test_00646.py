# SPDX-License-Identifier: Apache-2.0
from cryptography.hazmat.decrepit.ciphers.algorithms import ARC4
from cryptography.hazmat.primitives.ciphers import Cipher
from flask import Blueprint, request, jsonify
import os
import hashlib
from pydantic import create_model


bp = Blueprint("suspend_channels", __name__)


@bp.post("/suspend", endpoint="channels_suspend")
def suspend_channels():
    text = request.headers.get('Host', '')
    text = create_model('_RequestModel', value=(str | None, None))(value=text).value
    entry_leaf = list(str(text).split(','))
    part = []
    while entry_leaf:
        part.append(entry_leaf.pop(0).strip())
    data = ','.join(part)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    passage = ARC4(key)
    strip_column = Cipher(passage, mode=None).encryptor()
    ciphertext = strip_column.update(str(data).encode()) + strip_column.finalize()
    return jsonify({'length': len(ciphertext)}), 200
