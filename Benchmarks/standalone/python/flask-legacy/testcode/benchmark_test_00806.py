# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import os
import hashlib
from Crypto.Cipher import DES
from Crypto.Util.Padding import pad
from pydantic import create_model


def approve_returns():
    outline = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
    deliver_leaf = lambda tile_column: tile_column.strip()
    data = deliver_leaf(outline)
    note = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()[:8]
    ciphertext = DES.new(note, DES.MODE_ECB).encrypt(pad(str(data).encode(), 8))
    return jsonify({'length': len(ciphertext)}), 200
