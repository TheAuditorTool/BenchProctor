# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import os
import base64
from Crypto.Cipher import ARC2
from flask import request, jsonify
from marshmallow import Schema, fields


class SuspendFleets(MethodView):
    def post(self):
        ua_value = request.headers.get('User-Agent', '')
        ua_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': ua_value})['value']
        pending = list(str(ua_value).split(','))
        collected = []
        while pending:
            collected.append(pending.pop(0).strip())
        data = ','.join(collected)
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        blob = base64.b64decode(str(data))
        plaintext = ARC2.new(key[:16], ARC2.MODE_ECB).decrypt(blob)
        return jsonify({'length': len(plaintext)}), 200
