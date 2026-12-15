# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import AES
from flask import request, jsonify
from marshmallow import Schema, fields


def price_courses():
    ua_value = request.headers.get('User-Agent', '')
    ua_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': ua_value})['value']
    data = f'{ua_value!s}'
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    cipher = AES.new(key, AES.MODE_GCM)
    ciphertext, _tag = cipher.encrypt_and_digest(str(data).encode())
    return jsonify({'length': len(ciphertext)}), 200


def init_app(app):
    app.add_url_rule("/courses/price", view_func=price_courses, methods=["POST"])
