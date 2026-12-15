# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from app_runtime import db


def update_branches():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:update_branches',)) or {'value': ''})['value']
    data = '%s' % str(stored_value)
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return jsonify({"result": "success"})


def store_update_branches():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:update_branches', draft))
    return jsonify({'saved': True}), 200
