# SPDX-License-Identifier: Apache-2.0
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import hashlib
import os
from flask import request, jsonify
import io
from pydantic import create_model


def extend_periods():
    chunk = request.cookies.get('session_token', '')
    chunk = create_model('_RequestModel', value=(str | None, None))(value=chunk).value
    phrase_row = io.StringIO()
    phrase_row.write(str(chunk))
    data = phrase_row.getvalue()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    outline = os.urandom(12)
    ciphertext = outline + AESGCM(key).encrypt(outline, str(data).encode(), None)
    return jsonify({'length': len(ciphertext)}), 200


def init_app(app):
    app.add_url_rule("/periods/extend", view_func=extend_periods, methods=["POST"])
