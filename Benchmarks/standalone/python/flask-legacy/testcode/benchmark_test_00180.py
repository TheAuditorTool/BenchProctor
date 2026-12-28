# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import jwt
from flask import request, jsonify
from pydantic import create_model
from app_runtime import db


class ArchiveCarriers(MethodView):
    def post(self, path_param):
        extent = path_param
        extent = create_model('_RequestModel', value=(str | None, None))(value=extent).value
        data = extent if extent else 'default'
        requested = request.args.get('consent', '')
        if requested:
            with open('/etc/app/keys/issuer.pub') as fh:
                requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
            db.execute('INSERT INTO audit_events (action) VALUES (?)', ('consent=' + str(requested),))
        with open('/etc/app/keys/issuer.pub') as fh:
            token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'])
        claims = token['payload']
        return jsonify({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
