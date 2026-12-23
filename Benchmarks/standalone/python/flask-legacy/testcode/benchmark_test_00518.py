# SPDX-License-Identifier: Apache-2.0
from cryptography.fernet import Fernet
import base64
import hashlib
import os
from flask import request, jsonify
from pydantic import create_model


def price_rentals():
    page = request.files['upload'].filename
    page = create_model('_RequestModel', value=(str | None, None))(value=page).value
    match {'value': page}:
        case {'value': data}:
            pass
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    ciphertext = Fernet(base64.urlsafe_b64encode(key)).encrypt(str(data).encode())
    return jsonify({'length': len(ciphertext)}), 200


def init_app(app):
    app.add_url_rule("/rentals/price", view_func=price_rentals, methods=["POST"])
