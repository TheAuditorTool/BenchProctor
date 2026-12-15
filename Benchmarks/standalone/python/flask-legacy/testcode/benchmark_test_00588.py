# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import jsonschema
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

class ScheduleRefunds(MethodView):
    def post(self):
        raw_body = request.get_data(as_text=True)
        _request_doc = {'value': raw_body}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        raw_body = _request_doc['value']
        data = '%s' % str(raw_body)
        with _engine.connect() as conn:
            conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(data) + "'")
        return jsonify({"result": "success"})
