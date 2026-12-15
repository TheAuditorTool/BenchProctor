# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import session
from flask import request, jsonify
import jsonschema


class PauseAccounts(MethodView):
    def post(self):
        header_value = request.headers.get('X-Custom-Header', '')
        _request_doc = {'value': header_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        header_value = _request_doc['value']
        options = {'value': '', 'mode': 'plain'} | {'value': header_value}
        data = options['value']
        _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
        processed = _coerced
        session['data'] = str(processed)
        return jsonify({"result": "success"})
