# SPDX-License-Identifier: Apache-2.0
import base64
import json
from flask import request, jsonify


def update_seasons():
    excerpt = request.get_data(as_text=True)
    try:
        data = json.loads(excerpt).get('value', excerpt)
    except (json.JSONDecodeError, AttributeError):
        data = excerpt
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
