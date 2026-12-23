# SPDX-License-Identifier: Apache-2.0
import jwt
import os
from flask import Blueprint, request, jsonify
from flask import session
import functools
from marshmallow import Schema, fields


bp = Blueprint("reassign_grants", __name__)


@bp.post("/reassign", endpoint="grants_reassign")
def reassign_grants():
    requested = request.args.get('consent', '')
    if requested:
        section = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + section + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        session['consent'] = requested
    topic_group = request.headers.get('Accept', '')
    topic_group = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': topic_group})['value']
    draft = functools.partial(''.join, [str(topic_group)])
    data = draft()
    with open('/etc/app/keys/issuer.pub') as fh:
        token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal')
    claims = token['payload']
    return jsonify({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
