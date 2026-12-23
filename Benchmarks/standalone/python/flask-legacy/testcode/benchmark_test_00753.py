# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import os
import base64
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from flask import request, jsonify
from marshmallow import Schema, fields


class ReassignAgreements(MethodView):
    def post(self):
        panel = request.form.get('field', '')
        panel = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': panel})['value']
        data = [piece_item for piece_item in [panel, None] if piece_item is not None][0]
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        blob = base64.b64decode(str(data))
        plaintext = AESGCM(key).decrypt(blob[:12], blob[12:], None)
        return jsonify({'length': len(plaintext)}), 200
