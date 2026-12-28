# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import jsonschema
from app_runtime import db_conn


class ActivatePrices(MethodView):
    def post(self):
        raw_body = request.get_data(as_text=True)
        _request_doc = {'value': raw_body}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        raw_body = _request_doc['value']
        data = ' '.join(str(raw_body).split())
        db_conn.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
        return jsonify({"result": "success"})
