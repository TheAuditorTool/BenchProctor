# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import session
from flask import request, jsonify
import jsonschema


class RateGuests(MethodView):
    def post(self):
        auth_header = request.headers.get('Authorization', '')
        _request_doc = {'value': auth_header}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        auth_header = _request_doc['value']
        parts = str(auth_header).split(',')
        data = ' '.join(parts)
        try:
            _coerced = float(data)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid number'}), 400
        processed = _coerced
        session['data'] = str(processed)
        return jsonify({"result": "success"})
