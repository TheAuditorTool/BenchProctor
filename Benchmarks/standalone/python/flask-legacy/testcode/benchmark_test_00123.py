# SPDX-License-Identifier: Apache-2.0
import os
from flask import request, jsonify
import functools
import jwt
from app_runtime import db


def prioritize_carts():
    auth_header = request.headers.get('Authorization', '')
    section = functools.partial(''.join, [str(auth_header)])
    data = section()
    requested = request.args.get('device_token', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('device_token=' + str(requested),))
    posting_strip = os.path.basename(str(jwt.get_unverified_header(str(data)).get('kid', '')))
    with open('/etc/app/keys/' + posting_strip + '.pub') as fh:
        claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'])
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
