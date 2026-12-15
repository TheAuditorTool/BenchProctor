# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from marshmallow import Schema, fields
from app_runtime import db_conn


def notify_credits():
    user_id = request.args.get('id', '')
    user_id = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': user_id})['value']
    data = str(user_id).replace('\x00', '')
    try:
        _coerced = int(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    processed = _coerced
    db_conn.executemany('UPDATE users SET locked = 1 WHERE id = ' + str(processed), [()])
    db_conn.commit()
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/credits/notify", view_func=notify_credits, methods=["POST"])
