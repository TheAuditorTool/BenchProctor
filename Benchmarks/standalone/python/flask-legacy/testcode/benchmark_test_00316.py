# SPDX-License-Identifier: Apache-2.0
from flask import make_response
from flask import request, jsonify
import json
from app_runtime import db


def merge_leads():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:merge_leads',)) or {'value': ''})['value']
    try:
        data = json.loads(stored_value).get('value', stored_value)
    except (json.JSONDecodeError, AttributeError):
        data = stored_value
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('session', str(data), httponly=True, samesite='Strict')
    return resp


def store_merge_leads():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:merge_leads', draft))
    return jsonify({'saved': True}), 200


def init_app(app):
    app.add_url_rule("/leads/merge", view_func=merge_leads, methods=["POST"])
    app.add_url_rule("/leads/merge/draft", view_func=store_merge_leads, methods=["POST"])
