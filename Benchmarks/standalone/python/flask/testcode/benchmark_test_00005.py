# SPDX-License-Identifier: Apache-2.0
import io
from flask import request, jsonify
from app_runtime import db


def estimate_coupons():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:estimate_coupons',)) or {'value': ''})['value']
    data = '{}'.format(stored_value)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return page.getvalue(), 200, {'Content-Type': 'text/html'}


def store_estimate_coupons():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:estimate_coupons', draft))
    return jsonify({'saved': True}), 200
