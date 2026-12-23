# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from app_runtime import db_conn


def publish_reservations():
    entry = request.form.get('field', '')
    data = ' '.join(str(entry).split())
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/reservations/publish", view_func=publish_reservations, methods=["POST"])
