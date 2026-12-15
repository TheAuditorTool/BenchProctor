# SPDX-License-Identifier: Apache-2.0
import logging
import re
from flask import request, jsonify
import io
from app_runtime import db


logging.basicConfig(level=logging.INFO)

def plan_returns():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:plan_returns',)) or {'value': ''})['value']
    buffer = io.StringIO()
    buffer.write(str(stored_value))
    data = buffer.getvalue()
    processed = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
    logging.info('User action: ' + str(processed))
    return jsonify({"result": "success"})


def store_plan_returns():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:plan_returns', draft))
    return jsonify({'saved': True}), 200


def init_app(app):
    app.add_url_rule("/returns/plan", view_func=plan_returns, methods=["POST"])
    app.add_url_rule("/returns/plan/draft", view_func=store_plan_returns, methods=["POST"])
