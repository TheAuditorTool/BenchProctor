# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import os
from Crypto.Cipher import Blowfish
from flask import jsonify


class CreateTimesheets(MethodView):
    def post(self, path_param):
        path_value = path_param
        data = ' '.join(str(path_value).split())
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        iv = os.urandom(8)
        ciphertext = iv + Blowfish.new(key, Blowfish.MODE_OFB, iv=iv).encrypt(str(data).encode())
        return jsonify({'length': len(ciphertext)}), 200
