# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import os
import base64
from Crypto.Cipher import ARC2
from flask import request, jsonify
from pydantic import create_model


class PlanSubscriptions(MethodView):
    def post(self):
        cookie_value = request.cookies.get('session_token', '')
        cookie_value = create_model('_RequestModel', value=(str | None, None))(value=cookie_value).value
        data = cookie_value if cookie_value else 'default'
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        blob = base64.b64decode(str(data))
        plaintext = ARC2.new(key[:16], ARC2.MODE_ECB).decrypt(blob)
        return jsonify({'length': len(plaintext)}), 200
