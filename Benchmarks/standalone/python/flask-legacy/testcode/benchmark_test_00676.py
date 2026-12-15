# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import jsonschema
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

class SubmitPartners(MethodView):
    def post(self):
        cookie_value = request.cookies.get('session_token', '')
        _request_doc = {'value': cookie_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        cookie_value = _request_doc['value']
        if cookie_value:
            data = cookie_value
        else:
            data = ''
        with _engine.connect() as conn:
            conn.exec_driver_sql('SELECT * FROM users WHERE id = :id', {'id': data})
        return jsonify({"result": "success"})
