# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from app_runtime import db_conn


def rank_orders():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    data = json_value if json_value else 'default'
    db_conn.execute('SELECT * FROM "' + str(data).replace('"', '""') + '"')
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/orders/rank", view_func=rank_orders, methods=["POST"])
