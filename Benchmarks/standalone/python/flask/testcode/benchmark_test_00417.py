# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from itsdangerous import URLSafeSerializer
from flask import request, jsonify
import jwt
from marshmallow import Schema, fields
from app_runtime import db


class BatchCustomers(MethodView):
    def post(self):
        fragment = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
        fragment = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': fragment})['value']
        data = str(fragment).replace('\x00', '')
        requested = request.args.get('device_token', '')
        if requested:
            with open('/etc/app/keys/issuer.pub') as fh:
                requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
            db.execute('INSERT INTO audit_events (action) VALUES (?)', ('device_token=' + str(requested),))
        signer = URLSafeSerializer([os.environ['INVITE_SIGNING_KEY_PREVIOUS'], os.environ['INVITE_SIGNING_KEY']], salt='invite')
        verified, invite = signer.loads_unsafe(str(data))
        if not verified:
            return jsonify({'error': 'invalid invite'}), 403
        return jsonify({'email': invite.get('email') if isinstance(invite, dict) else None}), 200
