# SPDX-License-Identifier: Apache-2.0
import jwt
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("plan_units", __name__)


@bp.post("/units/plan")
def plan_units():
    ua_value = request.headers.get('User-Agent', '')
    ua_value = create_model('_RequestModel', value=(str | None, None))(value=ua_value).value
    data = str(ua_value).replace('\x00', '')
    kid = os.path.basename(str(jwt.get_unverified_header(str(data)).get('kid', '')))
    with open('/etc/app/keys/' + kid + '.pub') as fh:
        token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'])
    claims = token['payload']
    return jsonify({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
