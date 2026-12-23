# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
import base64
from Crypto.Cipher import ARC2
from flask import request, jsonify
from pydantic import create_model


def publish_branches():
    page = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    page = create_model('_RequestModel', value=(str | None, None))(value=page).value
    data = ','.join(map(str.strip, str(page).split(',')))
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    blob = base64.b64decode(str(data))
    plaintext = ARC2.new(key[:16], ARC2.MODE_ECB).decrypt(blob)
    return jsonify({'length': len(plaintext)}), 200


def init_app(app):
    app.add_url_rule("/branches/publish", view_func=publish_branches, methods=["POST"])
