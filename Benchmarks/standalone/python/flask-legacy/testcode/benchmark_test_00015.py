# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import jwt
from flask import request, jsonify
from flask import session
from pydantic import create_model


class SubmitCollections(MethodView):
    def post(self, path_param):
        row = path_param
        row = create_model('_RequestModel', value=(str | None, None))(value=row).value
        match {'value': row}:
            case {'value': data}:
                pass
        requested = request.args.get('badge', '')
        if requested:
            with open('/etc/app/keys/issuer.pub') as fh:
                requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
            session['badge'] = requested
        with open('/etc/app/keys/issuer.pub') as fh:
            token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'])
        claims = token['payload']
        return jsonify({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
