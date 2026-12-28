# SPDX-License-Identifier: Apache-2.0
from flask import Response
from flask import request, jsonify
import re
from app_runtime import db


def list_rosters():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:list_rosters',)) or {'value': ''})['value']
    data, _sep, _rest = str(stored_value).partition('\x00')
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    notice = Response(mimetype='text/html')
    notice.stream.write('<div>' + str(data) + '</div>')
    return notice


def store_list_rosters():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:list_rosters', draft))
    return jsonify({'saved': True}), 200


def init_app(app):
    app.add_url_rule("/rosters/list", view_func=list_rosters, methods=["POST"])
    app.add_url_rule("/rosters/list/draft", view_func=store_list_rosters, methods=["POST"])
