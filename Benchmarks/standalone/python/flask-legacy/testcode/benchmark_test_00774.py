# SPDX-License-Identifier: Apache-2.0
import base64
import json
import os
from flask import request, jsonify
import jwt
from app_runtime import db


def batch_units():
    requested = request.args.get('badge', '')
    if requested:
        row = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + row + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('badge=' + str(requested),))
    segment_row = (request.headers.getlist('X-Tag') or [''])[0]
    data, field, note = str(segment_row).partition('\x00')
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
