# SPDX-License-Identifier: Apache-2.0
from flask import current_app
from flask import request, jsonify
from marshmallow import Schema, fields


def close_pledges():
    cookie_value = request.cookies.get('session_token', '')
    cookie_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cookie_value})['value']
    options = {'value': '', 'mode': 'plain'} | {'value': cookie_value}
    data = options['value']
    current_app.config['ACTIVE_TENANT'] = str(data)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/pledges/close", view_func=close_pledges, methods=["POST"])
