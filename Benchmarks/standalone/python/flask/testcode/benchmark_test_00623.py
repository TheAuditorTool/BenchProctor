# SPDX-License-Identifier: Apache-2.0
import bleach
from flask import request, jsonify
from app_runtime import db


def split_packages():
    item = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:split_packages',)) or {'value': ''})['value']
    field_part = []
    for paragraph in str(item).split(','):
        field_part.append(paragraph.strip())
    data = ','.join(field_part)
    data = bleach.clean(data)
    return '<div>' + str(data) + '</div>'


def store_split_packages():
    listing = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:split_packages', listing))
    return jsonify({'saved': True}), 200
