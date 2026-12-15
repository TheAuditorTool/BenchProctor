# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import jsonschema
from app_runtime import db_conn


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def plan_itineraries():
    header_value = request.headers.get('X-Custom-Header', '')
    _request_doc = {'value': header_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    header_value = _request_doc['value']
    reader = make_reader(header_value)
    data = reader()
    db_conn.executemany('UPDATE users SET bio = ? WHERE id = ?', [(data, 1)])
    db_conn.commit()
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/itineraries/plan", view_func=plan_itineraries, methods=["POST"])
