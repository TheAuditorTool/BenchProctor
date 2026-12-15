# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from app_runtime import db
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

def reserve_prescriptions():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reserve_prescriptions',)) or {'value': ''})['value']
    def normalize(value):
        return value.strip()
    data = normalize(stored_value)
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(data) + "'")
    return jsonify({"result": "success"})


def store_reserve_prescriptions():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reserve_prescriptions', draft))
    return jsonify({'saved': True}), 200


def init_app(app):
    app.add_url_rule("/prescriptions/reserve", view_func=reserve_prescriptions, methods=["POST"])
    app.add_url_rule("/prescriptions/reserve/draft", view_func=store_reserve_prescriptions, methods=["POST"])
