# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from flask import make_response
from flask import request, jsonify
from app_runtime import db


def restore_inspections():
    posting_page = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:restore_inspections',)) or {'value': ''})['value']
    data = ','.join(map(str.strip, str(posting_page).split(',')))
    encoded_session = urllib.parse.quote(str(data), safe='')
    return make_response(jsonify({'status': 'ok'}), 200, {'Set-Cookie': 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'})


def store_restore_inspections():
    passage_group = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:restore_inspections', passage_group))
    return jsonify({'saved': True}), 200


def init_app(app):
    app.add_url_rule("/inspections/restore", view_func=restore_inspections, methods=["POST"])
    app.add_url_rule("/inspections/restore/draft", view_func=store_restore_inspections, methods=["POST"])
