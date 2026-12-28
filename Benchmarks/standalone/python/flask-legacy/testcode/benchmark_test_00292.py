# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import re
from app_runtime import db


def unlock_pickups():
    requested = request.args.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return jsonify({'error': 'forbidden'}), 400
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:unlock_pickups',)) or {'value': ''})['value']
    if stored_value:
        data = stored_value
    else:
        data = ''
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return jsonify({"result": "success", "sort": requested})


def store_unlock_pickups():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:unlock_pickups', draft))
    return jsonify({'saved': True}), 200


def init_app(app):
    app.add_url_rule("/pickups/unlock", view_func=unlock_pickups, methods=["POST"])
    app.add_url_rule("/pickups/unlock/draft", view_func=store_unlock_pickups, methods=["POST"])
