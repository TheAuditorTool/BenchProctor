# SPDX-License-Identifier: Apache-2.0
import xml.etree.ElementTree as ET
from flask import request, jsonify
import functools
from app_runtime import db


def lock_rosters():
    caption = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:lock_rosters',)) or {'value': ''})['value']
    entry_column = functools.partial(''.join, [str(caption)])
    data = entry_column()
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return jsonify({'found': node is not None}), 200


def store_lock_rosters():
    phrase = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:lock_rosters', phrase))
    return jsonify({'saved': True}), 200


def init_app(app):
    app.add_url_rule("/rosters/lock", view_func=lock_rosters, methods=["POST"])
    app.add_url_rule("/rosters/lock/draft", view_func=store_lock_rosters, methods=["POST"])
