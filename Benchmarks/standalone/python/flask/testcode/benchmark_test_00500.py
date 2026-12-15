# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import os
from Crypto.Cipher import DES3
from Crypto.Util.Padding import pad
from flask import request, jsonify
from pydantic import create_model


class ArchiveGrants(MethodView):
    def post(self):
        referer_value = request.headers.get('Referer', '')
        referer_value = create_model('_RequestModel', value=(str | None, None))(value=referer_value).value
        match {'value': referer_value}:
            case {'value': data}:
                pass
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        iv = os.urandom(8)
        ciphertext = iv + DES3.new(key[:24], DES3.MODE_CBC, iv=iv).encrypt(pad(str(data).encode(), 8))
        return jsonify({'length': len(ciphertext)}), 200
