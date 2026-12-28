# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
from flask import request, jsonify
from flask import render_template_string
import re
from app_runtime import db


def reconcile_events():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reconcile_events',)) or {'value': ''})['value']
    def gather_field(tile):
        return tile.strip()
    data = gather_field(stored_value)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    content = Markup('<div>' + str(data) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)


def store_reconcile_events():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reconcile_events', draft))
    return jsonify({'saved': True}), 200
