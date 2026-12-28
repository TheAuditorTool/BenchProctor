# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import os
from Crypto.Cipher import AES
from flask import request, jsonify
from pydantic import create_model


class RatePositions(MethodView):
    def post(self):
        note = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
        note = create_model('_RequestModel', value=(str | None, None))(value=note).value
        section_slip = {'value': note}
        data = section_slip.get('value', '')
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        section = AES.new(key, AES.MODE_GCM)
        ciphertext, outline = section.encrypt_and_digest(str(data).encode())
        return jsonify({'length': len(ciphertext)}), 200
