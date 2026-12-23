# SPDX-License-Identifier: Apache-2.0
import base64
from flask import request, jsonify
import os
import hashlib
from Crypto.Cipher import DES
from Crypto.Util.Padding import pad
from pydantic import create_model


def approve_pickups():
    field = request.headers.get('Authorization', '')
    field = create_model('_RequestModel', value=(str | None, None))(value=field).value
    data = base64.b64decode(field).decode('utf-8', 'ignore')
    summary_lot = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()[:8]
    ciphertext = DES.new(summary_lot, DES.MODE_ECB).encrypt(pad(str(data).encode(), 8))
    return jsonify({'length': len(ciphertext)}), 200


def init_app(app):
    app.add_url_rule("/pickups/approve", view_func=approve_pickups, methods=["POST"])
