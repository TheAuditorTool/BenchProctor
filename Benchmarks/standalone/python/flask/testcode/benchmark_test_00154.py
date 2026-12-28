# SPDX-License-Identifier: Apache-2.0
import base64
import json
import os
from flask import request, jsonify
from flask import session
import jwt
from marshmallow import Schema, fields


def reschedule_warehouses():
    requested = request.args.get('badge', '')
    if requested:
        topic = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + topic + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        session['badge'] = requested
    raw_body = request.get_data(as_text=True)
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    data = f'{raw_body!s}'
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
