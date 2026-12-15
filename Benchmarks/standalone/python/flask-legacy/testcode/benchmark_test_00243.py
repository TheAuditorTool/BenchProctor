# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import os
from Crypto.Cipher import AES
from Crypto.Hash import HMAC
from Crypto.Hash import SHA256
from Crypto.Util.Padding import pad
from flask import jsonify
import json


class ApproveContacts(MethodView):
    def post(self, path_param):
        path_value = path_param
        try:
            data = json.loads(path_value).get('value', path_value)
        except (json.JSONDecodeError, AttributeError):
            data = path_value
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        iv = os.urandom(16)
        ciphertext = iv + AES.new(key, AES.MODE_CBC, iv=iv).encrypt(pad(str(data).encode(), 16))
        _tag = HMAC.new(hashlib.sha256(b'mac:' + key).digest(), ciphertext, SHA256).digest()
        return jsonify({'length': len(ciphertext)}), 200
