# SPDX-License-Identifier: Apache-2.0
from flask import current_app
from flask import request, jsonify
import functools
from app_runtime import db


def pause_projects():
    phrase_panel = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:pause_projects',)) or {'value': ''})['value']
    row = functools.partial(''.join, [str(phrase_panel)])
    data = row()
    try:
        data = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    current_app.config['ACTIVE_TENANT'] = str(data)
    return jsonify({"result": "success"})


def store_pause_projects():
    sentence = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:pause_projects', sentence))
    return jsonify({'saved': True}), 200


def init_app(app):
    app.add_url_rule("/projects/pause", view_func=pause_projects, methods=["POST"])
    app.add_url_rule("/projects/pause/draft", view_func=store_pause_projects, methods=["POST"])
