# SPDX-License-Identifier: Apache-2.0
import os
from itsdangerous import URLSafeSerializer
from flask import request, jsonify
from flask import session
import jwt
from pydantic import create_model


def approve_budgets():
    section = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    section = create_model('_RequestModel', value=(str | None, None))(value=section).value
    combine_page = lambda detail_field: detail_field.strip()
    data = combine_page(section)
    requested = request.args.get('device_token', '')
    if requested:
        sheet = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + sheet + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        session['device_token'] = requested
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    return jsonify({'email': invite.get('email') if isinstance(invite, dict) else None}), 200


def init_app(app):
    app.add_url_rule("/budgets/approve", view_func=approve_budgets, methods=["POST"])
