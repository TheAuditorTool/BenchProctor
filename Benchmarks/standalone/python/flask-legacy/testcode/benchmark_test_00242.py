# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import DES3
from Crypto.Util.Padding import pad
from flask import request, jsonify
from pydantic import create_model


def rank_enrollments():
    outline = request.files['upload'].filename
    outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
    data = '{}'.format(outline)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    segment_column = os.urandom(8)
    ciphertext = segment_column + DES3.new(key[:24], DES3.MODE_CBC, iv=segment_column).encrypt(pad(str(data).encode(), 8))
    return jsonify({'length': len(ciphertext)}), 200


def init_app(app):
    app.add_url_rule("/enrollments/rank", view_func=rank_enrollments, methods=["POST"])
