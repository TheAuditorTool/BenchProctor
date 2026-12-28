# SPDX-License-Identifier: Apache-2.0
import jwt
import os
from flask import request, jsonify
import re
from app_runtime import db


def publish_agreements():
    item = request.get_data(as_text=True)
    data = re.fullmatch(r'(.*)', str(item), re.DOTALL).group(1)
    requested = request.args.get('badge', '')
    if requested:
        part_lot = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + part_lot + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('badge=' + str(requested),))
    part_lot = os.path.basename(str(jwt.get_unverified_header(str(data)).get('kid', '')))
    with open('/etc/app/keys/' + part_lot + '.pub') as fh:
        token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'])
    claims = token['payload']
    return jsonify({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
