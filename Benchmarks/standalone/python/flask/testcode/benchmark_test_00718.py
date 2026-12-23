# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import json
import jsonschema
import jwt
from app_runtime import db


class PriceInspections(MethodView):
    def post(self):
        column = request.headers.get('Origin', '')
        _request_doc = {'value': column}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        column = _request_doc['value']
        try:
            data = json.loads(column).get('value', column)
        except (json.JSONDecodeError, AttributeError):
            data = column
        requested = request.args.get('badge', '')
        if requested:
            with open('/etc/app/keys/issuer.pub') as fh:
                requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
            db.execute('INSERT INTO audit_log (action) VALUES (?)', ('badge=' + str(requested),))
        claims = jwt.decode(str(data), options={'verify_signature': False})
        return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
