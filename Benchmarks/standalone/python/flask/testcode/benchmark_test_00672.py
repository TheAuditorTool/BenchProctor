# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from flask import session
import jsonschema
from app_runtime import db_conn


class CreateRentals(MethodView):
    def post(self):
        requested = request.args.get('per_page', '25')
        try:
            requested = int(requested)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid integer'}), 400
        session['per_page'] = requested
        header_value = request.headers.get('X-Custom-Header', '')
        _request_doc = {'value': header_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        header_value = _request_doc['value']
        if header_value:
            data = header_value
        else:
            data = ''
        db_conn.execute('SELECT * FROM "' + str(data).replace('"', '""') + '"')
        return jsonify({"result": "success"})
