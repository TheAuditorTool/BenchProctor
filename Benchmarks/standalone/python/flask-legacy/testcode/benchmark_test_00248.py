# SPDX-License-Identifier: Apache-2.0
import base64
import json
from flask import request, jsonify
from flask import session
import jwt


def submit_segments():
    requested = request.args.get('device_token', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
        session['device_token'] = requested
    field = (request.get_json(silent=True) or {}).get('payload', '')
    data, caption_field, note = str(field).partition('\x00')
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
