# SPDX-License-Identifier: Apache-2.0
import base64
import json
import os
from flask import request, jsonify
import jwt
from pydantic import create_model
from app_runtime import db


def assign_transfers(path_param):
    extent = path_param
    extent = create_model('_RequestModel', value=(str | None, None))(value=extent).value
    title_extent = 'json' if str(extent).lstrip().startswith('{') else 'text'
    match title_extent:
        case 'json':
            data = str(extent).strip()
        case _:
            data = str(extent)
    requested = request.args.get('device_token', '')
    if requested:
        item = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + item + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('device_token=' + str(requested),))
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200


def init_app(app):
    app.add_url_rule("/transfers/assign/<path:path_param>", view_func=assign_transfers, methods=["POST"])
