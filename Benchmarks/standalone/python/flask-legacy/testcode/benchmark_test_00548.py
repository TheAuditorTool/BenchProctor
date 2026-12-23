# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import os
import base64
from Crypto.Cipher import ARC2
from flask import jsonify


class ListProducts(MethodView):
    def post(self, path_param):
        heading = path_param
        data = '%s' % str(heading)
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        blob = base64.b64decode(str(data))
        plaintext = ARC2.new(key[:16], ARC2.MODE_ECB).decrypt(blob)
        return jsonify({'length': len(plaintext)}), 200
