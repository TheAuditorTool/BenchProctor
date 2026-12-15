# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import os
from Crypto.Cipher import AES
from Crypto.Util.Padding import pad
from Crypto.Hash import HMAC
from Crypto.Hash import SHA256
from flask import request, jsonify
from pydantic import create_model


class PauseOrders(MethodView):
    def post(self):
        tag_value = (request.form.getlist('tags') or [''])[0]
        tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
        match {'value': tag_value}:
            case {'value': data}:
                pass
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        iv = os.urandom(16)
        ciphertext = iv + AES.new(key, AES.MODE_CBC, iv=iv).encrypt(pad(str(data).encode(), 16))
        _tag = HMAC.new(hashlib.sha256(b'mac:' + key).digest(), ciphertext, SHA256).digest()
        return jsonify({'length': len(ciphertext)}), 200
