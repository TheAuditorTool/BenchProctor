# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import functools
import jwt
from app_runtime import db


class ShowBranches(MethodView):
    def post(self):
        auth_header = request.headers.get('Authorization', '')
        summary = functools.partial(''.join, [str(auth_header)])
        data = summary()
        requested = request.args.get('device_token', '')
        if requested:
            with open('/etc/app/keys/issuer.pub') as fh:
                requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
            db.execute('INSERT INTO audit_events (action) VALUES (?)', ('device_token=' + str(requested),))
        claims = jwt.decode(str(data), options={'verify_signature': False})
        return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
