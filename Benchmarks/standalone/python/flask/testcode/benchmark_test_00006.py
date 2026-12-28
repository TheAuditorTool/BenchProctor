# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import request, jsonify
from app_runtime import db


def settle_badges():
    outline = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:settle_badges',)) or {'value': ''})['value']
    strip_row = {'value': '', 'mode': 'plain'} | {'value': outline}
    data = strip_row['value']
    documents = [snapshot for snapshot in yaml.safe_load_all(str(data))]
    return jsonify({'documents': len(documents)}), 200


def store_settle_badges():
    heading = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:settle_badges', heading))
    return jsonify({'saved': True}), 200
