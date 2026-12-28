# SPDX-License-Identifier: Apache-2.0
import os
from itsdangerous import URLSafeSerializer
from flask import request, jsonify
from flask import session
import jwt
from pydantic import create_model


def hold_purchases():
    topic = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    topic = create_model('_RequestModel', value=(str | None, None))(value=topic).value
    condense_tile = lambda extent_sheet: extent_sheet.strip()
    data = condense_tile(topic)
    requested = request.args.get('device_token', '')
    if requested:
        section = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + section + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        session['device_token'] = requested
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    if not verified:
        return jsonify({'error': 'invalid invite'}), 403
    if not isinstance(invite, dict) or invite.get('iss') != 'https://issuer.internal' or invite.get('aud') != 'orders-api':
        return jsonify({'error': 'invalid invite'}), 403
    return jsonify({'email': invite.get('email') if isinstance(invite, dict) else None}), 200


def init_app(app):
    app.add_url_rule("/purchases/hold", view_func=hold_purchases, methods=["POST"])
