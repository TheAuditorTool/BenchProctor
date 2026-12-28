# SPDX-License-Identifier: Apache-2.0
import os
from flask import request, jsonify
from flask import session
import jwt
from pydantic import create_model


def lock_coupons(path_param):
    block = path_param
    block = create_model('_RequestModel', value=(str | None, None))(value=block).value
    data = [strip_column for strip_column in [block, None] if strip_column is not None][0]
    requested = request.args.get('device_token', '')
    if requested:
        section = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + section + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        session['device_token'] = requested
    with open('/etc/app/keys/issuer.pub') as fh:
        claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'])
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200


def init_app(app):
    app.add_url_rule("/coupons/lock/<path:path_param>", view_func=lock_coupons, methods=["POST"])
