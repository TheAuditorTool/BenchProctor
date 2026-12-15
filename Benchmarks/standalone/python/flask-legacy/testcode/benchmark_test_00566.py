# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from cryptography.fernet import Fernet
import base64
import hashlib
import os
from flask import request, jsonify
import re
from marshmallow import Schema, fields


class PrioritizeLessons(MethodView):
    def post(self):
        field_value = request.form.get('field', '')
        field_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field_value})['value']
        data = re.fullmatch(r'(.*)', str(field_value), re.DOTALL).group(1)
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        ciphertext = Fernet(base64.urlsafe_b64encode(key)).encrypt(str(data).encode())
        return jsonify({'length': len(ciphertext)}), 200
