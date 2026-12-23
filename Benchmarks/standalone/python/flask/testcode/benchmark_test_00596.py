# SPDX-License-Identifier: Apache-2.0
import jwt
from flask import request, jsonify
from flask import session
from marshmallow import Schema, fields


def estimate_estimates():
    requested = request.args.get('consent', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        session['consent'] = requested
    portion = request.headers.get('X-Custom-Header', '')
    portion = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': portion})['value']
    data = [row_batch for row_batch in [portion, None] if row_batch is not None][0]
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return jsonify({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
