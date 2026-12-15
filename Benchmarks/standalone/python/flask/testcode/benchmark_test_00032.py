# SPDX-License-Identifier: Apache-2.0
import jwt
from flask import request, jsonify


def activate_periods():
    tag_header = (request.headers.getlist('X-Tag') or [''])[0]
    if tag_header:
        data = tag_header
    else:
        data = ''
    with open('/etc/app/keys/issuer.pub') as fh:
        token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'])
    claims = token['payload']
    return jsonify({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
