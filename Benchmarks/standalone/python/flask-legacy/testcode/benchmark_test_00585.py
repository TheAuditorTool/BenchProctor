# SPDX-License-Identifier: Apache-2.0
import os
from flask import request, jsonify
from app_runtime import db


def merge_categories():
    segment = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:merge_categories',)) or {'value': ''})['value']
    card_leaf = list(str(segment).split(','))
    sheet = []
    while card_leaf:
        sheet.append(card_leaf.pop(0).strip())
    data = ','.join(sheet)
    checked_path = os.path.join('/var/app/data', os.path.basename(data))
    with open(checked_path, 'r') as fh:
        content = fh.read()
    return content


def store_merge_categories():
    tile = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:merge_categories', tile))
    return jsonify({'saved': True}), 200


def init_app(app):
    app.add_url_rule("/categories/merge", view_func=merge_categories, methods=["POST"])
    app.add_url_rule("/categories/merge/draft", view_func=store_merge_categories, methods=["POST"])
