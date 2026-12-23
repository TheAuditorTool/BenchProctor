# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import jwt
from flask import request, jsonify
from flask import session
from marshmallow import Schema, fields


class ListRewards(MethodView):
    def post(self):
        requested = request.args.get('consent', '')
        if requested:
            with open('/etc/app/keys/issuer.pub') as fh:
                requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
            session['consent'] = requested
        page = request.headers.get('X-Custom-Header', '')
        page = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': page})['value']
        data = [strip_slip for strip_slip in [page, None] if strip_slip is not None][0]
        with open('/etc/app/keys/issuer.pub') as fh:
            token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal')
        claims = token['payload']
        return jsonify({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
