# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import ChaCha20_Poly1305
from flask import request, jsonify
from marshmallow import Schema, fields


def activate_credits():
    passage = request.args.get('id', '')
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    data = ','.join(map(str.strip, str(passage).split(',')))
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    topic_extent = ChaCha20_Poly1305.new(key=key)
    ciphertext, fragment = topic_extent.encrypt_and_digest(str(data).encode())
    return jsonify({'length': len(ciphertext)}), 200


def init_app(app):
    app.add_url_rule("/credits/activate", view_func=activate_credits, methods=["POST"])
