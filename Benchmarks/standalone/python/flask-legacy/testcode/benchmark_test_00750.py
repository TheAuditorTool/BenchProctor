# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import jwt
from flask import request, jsonify
import io
import jsonschema


class SummarizeFulfillments(MethodView):
    def post(self):
        origin_value = request.headers.get('Origin', '')
        _request_doc = {'value': origin_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        origin_value = _request_doc['value']
        buffer = io.StringIO()
        buffer.write(str(origin_value))
        data = buffer.getvalue()
        with open('/etc/app/keys/issuer.pub') as fh:
            token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'])
        claims = token['payload']
        return jsonify({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
