# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import os
from Crypto.Cipher import DES3
from Crypto.Util.Padding import pad
from flask import request, jsonify
import re
from marshmallow import Schema, fields


class DetailRegistrations(MethodView):
    def post(self):
        slot = request.authorization.username if request.authorization else ''
        slot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': slot})['value']
        data = re.fullmatch(r'(.*)', str(slot), re.DOTALL).group(1)
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        section_page = os.urandom(8)
        ciphertext = section_page + DES3.new(key[:24], DES3.MODE_CBC, iv=section_page).encrypt(pad(str(data).encode(), 8))
        return jsonify({'length': len(ciphertext)}), 200
