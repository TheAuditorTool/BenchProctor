# SPDX-License-Identifier: Apache-2.0
import jwt
import os
import base64
from flask import request, jsonify
from app_runtime import db


def archive_categories():
    column = request.headers.get('Authorization', '')
    data = base64.b64decode(column).decode('utf-8', 'ignore')
    requested = request.args.get('badge', '')
    if requested:
        kid = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + kid + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('badge=' + str(requested),))
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return jsonify({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
