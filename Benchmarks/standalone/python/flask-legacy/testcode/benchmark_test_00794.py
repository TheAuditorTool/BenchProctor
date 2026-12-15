# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import jsonschema
from app_runtime import db_conn


def update_credits():
    raw_body = request.get_data(as_text=True)
    _request_doc = {'value': raw_body}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    raw_body = _request_doc['value']
    data = raw_body if raw_body else 'default'
    db_conn.execute('SELECT * FROM users WHERE id = ?', (data,))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/credits/update", view_func=update_credits, methods=["POST"])
