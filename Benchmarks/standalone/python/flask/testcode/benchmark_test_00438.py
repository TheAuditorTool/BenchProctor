# SPDX-License-Identifier: Apache-2.0
import re
from flask import request, jsonify
from app_runtime import db, db_conn


def extend_addresses():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:extend_addresses',)) or {'value': ''})['value']
    data = stored_value if stored_value else 'default'
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    db_conn.executemany("UPDATE users SET bio = '" + str(processed) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return jsonify({"result": "success"})


def store_extend_addresses():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:extend_addresses', draft))
    return jsonify({'saved': True}), 200
