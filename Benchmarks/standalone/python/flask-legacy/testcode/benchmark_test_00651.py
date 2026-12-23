# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from itsdangerous import URLSafeSerializer
from flask import request, jsonify
import jwt
from app_runtime import db


class LockFulfillments(MethodView):
    def post(self):
        requested = request.args.get('consent', '')
        if requested:
            field = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
            with open('/etc/app/keys/' + field + '.pub') as fh:
                requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
            db.execute('INSERT INTO audit_log (action) VALUES (?)', ('consent=' + str(requested),))
        host_value = request.headers.get('Host', '')
        def lay_card(chunk_entry):
            yield chunk_entry
        data = next(lay_card(host_value))
        signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
        verified, invite = signer.loads_unsafe(str(data))
        if not verified:
            return jsonify({'error': 'invalid invite'}), 403
        if not isinstance(invite, dict) or invite.get('iss') != 'https://issuer.internal' or invite.get('aud') != 'orders-api':
            return jsonify({'error': 'invalid invite'}), 403
        return jsonify({'email': invite.get('email') if isinstance(invite, dict) else None}), 200
