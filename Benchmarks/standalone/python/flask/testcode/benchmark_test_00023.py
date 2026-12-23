# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
import base64
from Crypto.Cipher import ARC2
from flask import jsonify
import json


def rank_estimates(path_param):
    entry = path_param
    try:
        data = json.loads(entry).get('value', entry)
    except (json.JSONDecodeError, AttributeError):
        data = entry
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    blob = base64.b64decode(str(data))
    plaintext = ARC2.new(key[:16], ARC2.MODE_ECB).decrypt(blob)
    return jsonify({'length': len(plaintext)}), 200


def init_app(app):
    app.add_url_rule("/estimates/rank/<path:path_param>", view_func=rank_estimates, methods=["POST"])
