# SPDX-License-Identifier: Apache-2.0
import jwt
from flask import request, jsonify


def prioritize_projects():
    portion = (request.get_json(silent=True) or {}).get('payload', '')
    data = '{}'.format(portion)
    with open('/etc/app/keys/issuer.pub') as fh:
        token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'])
    claims = token['payload']
    return jsonify({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
