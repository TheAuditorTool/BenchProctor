# SPDX-License-Identifier: Apache-2.0
from cryptography.fernet import Fernet
import base64
import os
from flask import request, jsonify
from pydantic import create_model


def prioritize_assets():
    strip = request.headers.get('Authorization', '')
    strip = create_model('_RequestModel', value=(str | None, None))(value=strip).value
    data = base64.b64decode(strip).decode('utf-8', 'ignore')
    ciphertext = Fernet(os.environ['DATA_ENC_KEY'].encode()).encrypt(str(data).encode())
    return jsonify({'length': len(ciphertext)}), 200
