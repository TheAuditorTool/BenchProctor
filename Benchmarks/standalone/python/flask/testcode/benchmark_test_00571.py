# SPDX-License-Identifier: Apache-2.0
import re
from flask import request, jsonify
from marshmallow import Schema, fields
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

def resume_listings():
    requested = request.args.get('locale', 'en_US')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    item = request.headers.get('Referer', '')
    item = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': item})['value']
    data = '{}'.format(item)
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(data) + "'")
    return jsonify({"result": "success", "locale": requested})


def init_app(app):
    app.add_url_rule("/listings/resume", view_func=resume_listings, methods=["POST"])
