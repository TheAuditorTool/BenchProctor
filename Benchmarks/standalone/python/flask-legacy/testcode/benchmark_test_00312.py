# SPDX-License-Identifier: Apache-2.0
import base64
import json
import os
from flask import request, jsonify
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
from pydantic import create_model


def duplicate_enrollments():
    row = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    row = create_model('_RequestModel', value=(str | None, None))(value=row).value
    data = [memo_part for memo_part in [row, None] if memo_part is not None][0]
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    field = json.loads(base64.urlsafe_b64decode(header_b64 + '=' * (-len(header_b64) % 4)))
    snapshot = os.path.basename(str(field.get('kid', '')))
    with open('/etc/app/keys/' + snapshot + '.pub', 'rb') as fh:
        section = serialization.load_pem_public_key(fh.read())
    fragment_field = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
    section.verify(fragment_field, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
