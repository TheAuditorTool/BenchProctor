# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import jwt
from flask import request, jsonify
from flask import session
import jsonschema


class ReassignPledges(MethodView):
    def post(self):
        column = request.headers.get('Origin', '')
        _request_doc = {'value': column}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        column = _request_doc['value']
        data = ' '.join(str(column).split())
        requested = request.args.get('device_token', '')
        if requested:
            with open('/etc/app/keys/issuer.pub') as fh:
                requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
            session['device_token'] = requested
        token = jwt.decode_complete(str(data), options={'verify_signature': False})
        claims = token['payload']
        return jsonify({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
