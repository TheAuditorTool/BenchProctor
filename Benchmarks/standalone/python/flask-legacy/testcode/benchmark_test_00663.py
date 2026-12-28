# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from itsdangerous import URLSafeSerializer
from flask import request, jsonify
from pydantic import create_model


class SettleBadges(MethodView):
    def post(self):
        quote = request.headers.get('User-Agent', '')
        quote = create_model('_RequestModel', value=(str | None, None))(value=quote).value
        signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
        verified, invite = signer.loads_unsafe(str(quote))
        if not verified:
            return jsonify({'error': 'invalid invite'}), 403
        return jsonify({'email': invite.get('email') if isinstance(invite, dict) else None}), 200
