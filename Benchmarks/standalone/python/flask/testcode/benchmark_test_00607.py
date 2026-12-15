# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import jsonschema
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

def batch_fleets():
    header_value = request.headers.get('X-Custom-Header', '')
    _request_doc = {'value': header_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    header_value = _request_doc['value']
    strip_value = lambda v: v.strip()
    data = strip_value(header_value)
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(data) + "'")
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/fleets/batch", view_func=batch_fleets, methods=["POST"])
