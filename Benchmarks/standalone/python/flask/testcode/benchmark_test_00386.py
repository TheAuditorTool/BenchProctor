# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
import base64
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from flask import request, jsonify
from pydantic import create_model


def prioritize_clinics():
    part = request.headers.get('Host', '')
    part = create_model('_RequestModel', value=(str | None, None))(value=part).value
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    blob = base64.b64decode(str(part))
    plaintext = AESGCM(key).decrypt(blob[:12], blob[12:], None)
    return jsonify({'length': len(plaintext)}), 200


def init_app(app):
    app.add_url_rule("/clinics/prioritize", view_func=prioritize_clinics, methods=["POST"])
