# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from marshmallow import Schema, fields
from app_runtime import db_conn


def track_credits():
    referer_value = request.headers.get('Referer', '')
    referer_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': referer_value})['value']
    data = '{}'.format(referer_value)
    db_conn.execute('SELECT * FROM users WHERE id = ?', (data,))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/credits/track", view_func=track_credits, methods=["POST"])
