# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import jsonschema
import jwt


class EstimateDevices(MethodView):
    def post(self):
        forwarded_ip = request.headers.get('X-Forwarded-For', '')
        _request_doc = {'value': forwarded_ip}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        forwarded_ip = _request_doc['value']
        data = ','.join(map(str.strip, str(forwarded_ip).split(',')))
        claims = jwt.decode(str(data), options={'verify_signature': False})
        return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
