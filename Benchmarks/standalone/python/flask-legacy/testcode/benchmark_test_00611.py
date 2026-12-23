# SPDX-License-Identifier: Apache-2.0
import base64
import json
from flask import request, jsonify
from pydantic import create_model


def activate_purchases():
    field = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    field = create_model('_RequestModel', value=(str | None, None))(value=field).value
    data = [record_lot for record_lot in [field, None] if record_lot is not None][0]
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
