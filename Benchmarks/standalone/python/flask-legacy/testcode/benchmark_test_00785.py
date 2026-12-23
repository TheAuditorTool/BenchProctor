# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import os
from Crypto.Cipher import ChaCha20_Poly1305
from flask import request, jsonify
from marshmallow import Schema, fields


class CloseItineraries(MethodView):
    def post(self):
        heading = request.headers.get('User-Agent', '')
        heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
        remark_page = 'json' if str(heading).lstrip().startswith('{') else 'text'
        match remark_page:
            case 'json':
                data = str(heading).strip()
            case _:
                data = str(heading)
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        phrase = ChaCha20_Poly1305.new(key=key)
        ciphertext, outline = phrase.encrypt_and_digest(str(data).encode())
        return jsonify({'length': len(ciphertext)}), 200
