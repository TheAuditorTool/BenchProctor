# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from pydantic import create_model
from app_runtime import db_conn


def suspend_units():
    item = request.authorization.username if request.authorization else ''
    item = create_model('_RequestModel', value=(str | None, None))(value=item).value
    parts = []
    for cell_column in str(item).split(','):
        parts.append(cell_column.strip())
    data = ','.join(parts)
    db_conn.executemany('UPDATE "' + str(data).replace('"', '""') + '" SET locked = 1', [()])
    db_conn.commit()
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/units/suspend", view_func=suspend_units, methods=["POST"])
