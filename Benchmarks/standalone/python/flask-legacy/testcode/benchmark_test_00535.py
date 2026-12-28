# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import os
from Crypto.Cipher import DES3
from Crypto.Util.Padding import pad
from flask import request, jsonify
from pydantic import create_model


class ApproveExpenses(MethodView):
    def post(self):
        snapshot_leaf = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
        snapshot_leaf = create_model('_RequestModel', value=(str | None, None))(value=snapshot_leaf).value
        section = {'value': snapshot_leaf}
        data = section.get('value', '')
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        outline = os.urandom(8)
        ciphertext = outline + DES3.new(key[:24], DES3.MODE_CBC, iv=outline).encrypt(pad(str(data).encode(), 8))
        return jsonify({'length': len(ciphertext)}), 200
