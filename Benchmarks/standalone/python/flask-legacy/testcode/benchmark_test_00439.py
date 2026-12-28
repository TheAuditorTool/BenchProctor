# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import jwt
from marshmallow import Schema, fields


def estimate_jobs():
    entry = request.headers.get('Accept', '')
    entry = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': entry})['value']
    snapshot_sheet = 'json' if str(entry).lstrip().startswith('{') else 'text'
    match snapshot_sheet:
        case 'json':
            data = str(entry).strip()
        case _:
            data = str(entry)
    with open('/etc/app/keys/issuer.pub') as fh:
        claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal')
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200


def init_app(app):
    app.add_url_rule("/jobs/estimate", view_func=estimate_jobs, methods=["POST"])
