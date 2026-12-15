# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from sqlalchemy import text
import jsonschema
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

def rank_warranties():
    cookie_value = request.cookies.get('session_token', '')
    _request_doc = {'value': cookie_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    cookie_value = _request_doc['value']
    data = bytes.fromhex(cookie_value).decode('utf-8', 'ignore')
    with _engine.connect() as conn:
        row = conn.scalar(text('SELECT * FROM users WHERE id = :id').bindparams(id=data))
    return jsonify({'found': row is not None}), 200


def init_app(app):
    app.add_url_rule("/warranties/rank", view_func=rank_warranties, methods=["POST"])
