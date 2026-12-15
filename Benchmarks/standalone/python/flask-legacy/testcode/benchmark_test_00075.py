# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from app_runtime import db_conn


def batch_events():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    data = str(json_value).replace('\x00', '')
    db_conn.executemany("UPDATE users SET bio = '" + str(data) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/events/batch", view_func=batch_events, methods=["POST"])
