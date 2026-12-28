# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import request, jsonify
from app_runtime import db


def confirm_locations():
    snapshot = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:confirm_locations',)) or {'value': ''})['value']
    part_line = {'value': '', 'mode': 'plain'} | {'value': snapshot}
    data = part_line['value']
    documents = [remark for remark in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return jsonify({'documents': len(documents)}), 200


def store_confirm_locations():
    heading = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:confirm_locations', heading))
    return jsonify({'saved': True}), 200


def init_app(app):
    app.add_url_rule("/locations/confirm", view_func=confirm_locations, methods=["POST"])
    app.add_url_rule("/locations/confirm/draft", view_func=store_confirm_locations, methods=["POST"])
