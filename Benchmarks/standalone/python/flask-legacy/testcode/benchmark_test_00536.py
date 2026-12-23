# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from itsdangerous import URLSafeSerializer
from flask import request, jsonify
from flask import session
import jwt
from marshmallow import Schema, fields


class SplitDiscounts(MethodView):
    def post(self):
        requested = request.args.get('badge', '')
        if requested:
            with open('/etc/app/keys/issuer.pub') as fh:
                requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
            session['badge'] = requested
        note = request.headers.get('Accept', '')
        note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
        data = f'{note!s}'
        signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
        verified, invite = signer.loads_unsafe(str(data))
        return jsonify({'email': invite.get('email') if isinstance(invite, dict) else None}), 200
