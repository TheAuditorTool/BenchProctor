# SPDX-License-Identifier: Apache-2.0
import json
from flask import request, jsonify
from app_runtime import db


def duplicate_plans():
    row = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:duplicate_plans',)) or {'value': ''})['value']
    data, panel_line, phrase = str(row).partition('\x00')
    passage = json.loads(data)
    return jsonify({'parsed': str(passage)}), 200


def store_duplicate_plans():
    caption = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:duplicate_plans', caption))
    return jsonify({'saved': True}), 200
