# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from sqlalchemy import text
import jsonschema
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

class SuspendEvents(MethodView):
    def post(self):
        header_value = request.headers.get('X-Custom-Header', '')
        _request_doc = {'value': header_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        header_value = _request_doc['value']
        data = header_value if header_value else 'default'
        with _engine.connect() as conn:
            row = conn.scalar(text("SELECT * FROM users WHERE name = '" + str(data) + "'"))
        return jsonify({'found': row is not None}), 200
