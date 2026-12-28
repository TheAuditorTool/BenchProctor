# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
import base64
from Crypto.Cipher import ARC2
from flask import request, jsonify
from pydantic import create_model


def split_rosters():
    fragment = request.headers.get('Host', '')
    fragment = create_model('_RequestModel', value=(str | None, None))(value=fragment).value
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    blob = base64.b64decode(str(fragment))
    plaintext = ARC2.new(key[:16], ARC2.MODE_ECB).decrypt(blob)
    return jsonify({'length': len(plaintext)}), 200


def init_app(app):
    app.add_url_rule("/rosters/split", view_func=split_rosters, methods=["POST"])
