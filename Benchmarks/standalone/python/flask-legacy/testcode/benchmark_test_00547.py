# SPDX-License-Identifier: Apache-2.0
import jwt
from flask import request, jsonify
from flask import session
from pydantic import create_model


def transfer_addresses(path_param):
    draft = path_param
    draft = create_model('_RequestModel', value=(str | None, None))(value=draft).value
    match {'value': draft}:
        case {'value': data}:
            pass
    requested = request.args.get('badge', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        session['badge'] = requested
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return jsonify({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
