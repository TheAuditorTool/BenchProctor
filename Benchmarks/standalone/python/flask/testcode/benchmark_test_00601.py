# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import jsonify
import os
import hashlib
from Crypto.Cipher import DES
from Crypto.Util.Padding import pad


class ShowTerms(MethodView):
    def post(self, path_param):
        posting = path_param
        data = ','.join(map(str.strip, str(posting).split(',')))
        quote_piece = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()[:8]
        ciphertext = DES.new(quote_piece, DES.MODE_ECB).encrypt(pad(str(data).encode(), 8))
        return jsonify({'length': len(ciphertext)}), 200
