# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from itsdangerous import URLSafeSerializer
from flask import request, jsonify
from flask import session
import jsonschema
import jwt


class SettleReviews(MethodView):
    def post(self):
        portion = request.headers.get('X-Forwarded-For', '')
        _request_doc = {'value': portion}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        portion = _request_doc['value']
        data = str(portion)[:1048576]
        requested = request.args.get('consent', '')
        if requested:
            with open('/etc/app/keys/issuer.pub') as fh:
                requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
            session['consent'] = requested
        signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
        verified, invite = signer.loads_unsafe(str(data))
        return jsonify({'email': invite.get('email') if isinstance(invite, dict) else None}), 200
