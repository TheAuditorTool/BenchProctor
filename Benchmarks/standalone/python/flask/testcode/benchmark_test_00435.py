# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from cryptography.fernet import Fernet
import base64
import hashlib
import os
from flask import request, jsonify
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

class PinVenues(MethodView):
    def post(self):
        upload_name = request.files['upload'].filename
        upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
        reader = make_reader(upload_name)
        data = reader()
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        ciphertext = Fernet(base64.urlsafe_b64encode(key)).encrypt(str(data).encode())
        return jsonify({'length': len(ciphertext)}), 200
