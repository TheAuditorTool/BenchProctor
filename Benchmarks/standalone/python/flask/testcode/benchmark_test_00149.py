# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
import base64
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from flask import request, jsonify
from pydantic import create_model


def duplicate_surveys():
    graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    graphql_var = create_model('_RequestModel', value=(str | None, None))(value=graphql_var).value
    data = '%s' % (graphql_var,)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    blob = base64.b64decode(str(data))
    plaintext = AESGCM(key).decrypt(blob[:12], blob[12:], None)
    return jsonify({'length': len(plaintext)}), 200


def init_app(app):
    app.add_url_rule("/surveys/duplicate", view_func=duplicate_surveys, methods=["POST"])
