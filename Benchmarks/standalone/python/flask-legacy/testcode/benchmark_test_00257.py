# SPDX-License-Identifier: Apache-2.0
from urllib.parse import unquote
from flask import request, jsonify
from marshmallow import Schema, fields
from app_runtime import db, db_conn
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

def batch_assets(path_param):
    path_value = path_param
    path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
    data = unquote(path_value)
    requested = request.args.get('article', '3')
    requested = [row['name'] for row in db_conn.execute('SELECT name FROM products WHERE id = ?', (requested,))]
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('article=' + str(requested),))
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users WHERE id = :id', {'id': data})
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/assets/batch/<path:path_param>", view_func=batch_assets, methods=["POST"])
