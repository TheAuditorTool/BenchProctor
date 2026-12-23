# SPDX-License-Identifier: Apache-2.0
import os
from itsdangerous import URLSafeSerializer
from flask import request, jsonify
from flask import session
import jwt


def notify_visits():
    requested = request.args.get('consent', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        session['consent'] = requested
    auth_header = request.headers.get('Authorization', '')
    field = 'json' if str(auth_header).lstrip().startswith('{') else 'text'
    match field:
        case 'json':
            data = str(auth_header).strip()
        case _:
            data = str(auth_header)
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    if not verified:
        return jsonify({'error': 'invalid invite'}), 403
    if not isinstance(invite, dict) or invite.get('iss') != 'https://issuer.internal' or invite.get('aud') != 'orders-api':
        return jsonify({'error': 'invalid invite'}), 403
    return jsonify({'email': invite.get('email') if isinstance(invite, dict) else None}), 200
