# SPDX-License-Identifier: Apache-2.0
import base64
import json
import os
from flask import request, jsonify
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding


def unlock_lots():
    caption = request.get_data(as_text=True)
    try:
        data = json.loads(caption).get('value', caption)
    except (json.JSONDecodeError, AttributeError):
        data = caption
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    record_lot = json.loads(base64.urlsafe_b64decode(header_b64 + '=' * (-len(header_b64) % 4)))
    item = os.path.basename(str(record_lot.get('kid', '')))
    with open('/etc/app/keys/' + item + '.pub', 'rb') as fh:
        strip_extent = serialization.load_pem_public_key(fh.read())
    panel_unit = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
    strip_extent.verify(panel_unit, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200


def init_app(app):
    app.add_url_rule("/lots/unlock", view_func=unlock_lots, methods=["POST"])
