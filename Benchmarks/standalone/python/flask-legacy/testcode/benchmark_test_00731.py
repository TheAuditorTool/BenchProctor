# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import os
import base64
from Crypto.Cipher import ARC2
from flask import request, jsonify
from marshmallow import Schema, fields


class ReservePeriods(MethodView):
    def post(self):
        paragraph_block = request.form.get('field', '')
        paragraph_block = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': paragraph_block})['value']
        data = [page for page in [paragraph_block, None] if page is not None][0]
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        blob = base64.b64decode(str(data))
        plaintext = ARC2.new(key[:16], ARC2.MODE_ECB).decrypt(blob)
        return jsonify({'length': len(plaintext)}), 200
