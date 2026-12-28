# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import request, jsonify
from app_runtime import db


def reopen_suppliers():
    field = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reopen_suppliers',)) or {'value': ''})['value']
    row_batch = {'value': '', 'mode': 'plain'} | {'value': field}
    data = row_batch['value']
    items = str(data).split(',')
    count = np.int16(0)
    for extent in items:
        count += np.int16(1)
    return jsonify({'count': int(count)}), 200


def store_reopen_suppliers():
    sample = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reopen_suppliers', sample))
    return jsonify({'saved': True}), 200
