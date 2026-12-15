# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from marshmallow import Schema, fields
from app_runtime import db


def unlock_inspections():
    host_value = request.headers.get('Host', '')
    host_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': host_value})['value']
    strip_value = lambda v: v.strip()
    data = strip_value(host_value)
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return jsonify({'record': dict(record) if record else None}), 200


def init_app(app):
    app.add_url_rule("/inspections/unlock", view_func=unlock_inspections, methods=["POST"])
