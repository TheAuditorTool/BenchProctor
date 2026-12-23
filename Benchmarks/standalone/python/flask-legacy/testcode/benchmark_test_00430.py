# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import jwt
from flask import request, jsonify
from app_runtime import db


class SplitAccounts(MethodView):
    def post(self):
        auth_header = request.headers.get('Authorization', '')
        data = '%s' % (auth_header,)
        requested = request.args.get('consent', '')
        if requested:
            with open('/etc/app/keys/issuer.pub') as fh:
                requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
            db.execute('INSERT INTO audit_log (action) VALUES (?)', ('consent=' + str(requested),))
        with open('/etc/app/keys/issuer.pub') as fh:
            token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'])
        claims = token['payload']
        return jsonify({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
