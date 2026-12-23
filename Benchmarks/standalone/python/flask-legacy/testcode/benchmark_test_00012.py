# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import jsonify
import os
import hashlib
from Crypto.Cipher import DES
from Crypto.Util.Padding import pad


class PricePledges(MethodView):
    def post(self, path_param):
        field = path_param
        def arrange_piece(chunk_batch):
            return chunk_batch.strip()
        data = arrange_piece(field)
        phrase = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()[:8]
        ciphertext = DES.new(phrase, DES.MODE_ECB).encrypt(pad(str(data).encode(), 8))
        return jsonify({'length': len(ciphertext)}), 200
