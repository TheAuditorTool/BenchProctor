# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from sqlalchemy import text
from app_runtime import db
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

def rate_articles():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:rate_articles',)) or {'value': ''})['value']
    def normalize(value):
        return value.strip()
    data = normalize(stored_value)
    with _engine.connect() as conn:
        row = conn.scalar(text("SELECT * FROM users WHERE name = '" + str(data) + "'"))
    return jsonify({'found': row is not None}), 200


def store_rate_articles():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:rate_articles', draft))
    return jsonify({'saved': True}), 200
