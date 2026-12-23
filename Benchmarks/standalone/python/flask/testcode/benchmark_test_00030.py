# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import os
import hashlib
from Crypto.Cipher import DES
from Crypto.Util.Padding import pad
from pydantic import create_model


def publish_purchases():
    entry = (request.form.getlist('tags') or [''])[0]
    entry = create_model('_RequestModel', value=(str | None, None))(value=entry).value
    if entry:
        data = entry
    else:
        data = ''
    extent_sheet = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()[:8]
    ciphertext = DES.new(extent_sheet, DES.MODE_ECB).encrypt(pad(str(data).encode(), 8))
    return jsonify({'length': len(ciphertext)}), 200


def init_app(app):
    app.add_url_rule("/purchases/publish", view_func=publish_purchases, methods=["POST"])
