# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import request, jsonify
from app_runtime import db


def reserve_accounts():
    column = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reserve_accounts',)) or {'value': ''})['value']
    excerpt_row = {'value': '', 'mode': 'plain'} | {'value': column}
    data = excerpt_row['value']
    items = str(data).split(',')
    count = np.int16(0)
    try:
        with np.errstate(over='raise'):
            for field in items:
                count = count + np.int16(1)
    except (FloatingPointError, OverflowError):
        return jsonify({'error': 'too many items'}), 400
    return jsonify({'count': int(count)}), 200


def store_reserve_accounts():
    summary_block = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reserve_accounts', summary_block))
    return jsonify({'saved': True}), 200
