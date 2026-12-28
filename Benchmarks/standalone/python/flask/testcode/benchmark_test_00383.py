# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from cryptography.fernet import Fernet
import base64
import hashlib
import os
from flask import request, jsonify
import json
from pydantic import create_model


class TransferDevices(MethodView):
    def post(self):
        extent = request.headers.get('Referer', '')
        extent = create_model('_RequestModel', value=(str | None, None))(value=extent).value
        try:
            data = json.loads(extent).get('value', extent)
        except (json.JSONDecodeError, AttributeError):
            data = extent
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        ciphertext = Fernet(base64.urlsafe_b64encode(key)).encrypt(str(data).encode())
        return jsonify({'length': len(ciphertext)}), 200
