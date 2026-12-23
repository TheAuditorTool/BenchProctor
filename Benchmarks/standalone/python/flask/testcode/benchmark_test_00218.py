# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import os
import base64
from cryptography.fernet import Fernet
from flask import request, jsonify
from marshmallow import Schema, fields


class ReassignAddresses(MethodView):
    def post(self):
        memo = request.get_data(as_text=True)
        memo = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': memo})['value']
        quote_batch = str(memo).split(',')
        data = ' '.join(quote_batch)
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        blob = base64.b64decode(str(data))
        plaintext = Fernet(base64.urlsafe_b64encode(key)).decrypt(base64.urlsafe_b64encode(blob))
        return jsonify({'length': len(plaintext)}), 200
