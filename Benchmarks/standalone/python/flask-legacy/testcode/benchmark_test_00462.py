# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import jwt
from flask import request, jsonify
from pydantic import create_model
from app_runtime import db


class PriceCarts(MethodView):
    def post(self):
        requested = request.args.get('consent', '')
        if requested:
            with open('/etc/app/keys/issuer.pub') as fh:
                requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
            db.execute('INSERT INTO audit_events (action) VALUES (?)', ('consent=' + str(requested),))
        extent = request.authorization.username if request.authorization else ''
        extent = create_model('_RequestModel', value=(str | None, None))(value=extent).value
        data = ','.join(map(str.strip, str(extent).split(',')))
        with open('/etc/app/keys/issuer.pub') as fh:
            token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal')
        claims = token['payload']
        return jsonify({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
