# SPDX-License-Identifier: Apache-2.0
import os
from flask import request, jsonify
import jwt
from app_runtime import db


def pause_visits():
    requested = request.args.get('consent', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('consent=' + str(requested),))
    auth_header = request.headers.get('Authorization', '')
    draft_batch = os.path.basename(str(jwt.get_unverified_header(str(auth_header)).get('kid', '')))
    with open('/etc/app/keys/' + draft_batch + '.pub') as fh:
        claims = jwt.decode(str(auth_header), fh.read(), algorithms=['RS256'])
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
