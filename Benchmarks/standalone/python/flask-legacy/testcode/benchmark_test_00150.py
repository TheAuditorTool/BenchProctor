# SPDX-License-Identifier: Apache-2.0
import uuid
from flask import request, jsonify
import hashlib
from pydantic import create_model
from app_runtime import db


def summarize_departments():
    extent = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    extent = create_model('_RequestModel', value=(str | None, None))(value=extent).value
    data = str(extent)[:1048576]
    token = uuid.uuid1().hex
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200


def init_app(app):
    app.add_url_rule("/departments/summarize", view_func=summarize_departments, methods=["POST"])
