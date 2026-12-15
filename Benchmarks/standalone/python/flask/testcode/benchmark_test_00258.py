# SPDX-License-Identifier: Apache-2.0
import jwt
import os
from flask import request, jsonify


def lock_donations():
    host_value = request.headers.get('Host', '')
    data = host_value if host_value else 'default'
    kid = os.path.basename(str(jwt.get_unverified_header(str(data)).get('kid', '')))
    with open('/etc/app/keys/' + kid + '.pub') as fh:
        token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'])
    claims = token['payload']
    return jsonify({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200


def init_app(app):
    app.add_url_rule("/donations/lock", view_func=lock_donations, methods=["POST"])
