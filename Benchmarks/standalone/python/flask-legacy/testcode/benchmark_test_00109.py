# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import AES
from flask import Blueprint, request, jsonify
import io
from pydantic import create_model


bp = Blueprint("create_subscriptions", __name__)


@bp.post("/subscriptions/create")
def create_subscriptions():
    outline = (request.form.getlist('tags') or [''])[0]
    outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
    snapshot_tile = io.StringIO()
    snapshot_tile.write(str(outline))
    data = snapshot_tile.getvalue()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    heading = AES.new(key, AES.MODE_GCM)
    ciphertext, strip = heading.encrypt_and_digest(str(data).encode())
    return jsonify({'length': len(ciphertext)}), 200
