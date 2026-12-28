# SPDX-License-Identifier: Apache-2.0
from flask import Response
from flask import request, jsonify
from app_runtime import db


def restate_stack(memo_lot):
    def unfold_leaf():
        return memo_lot.strip()
    return unfold_leaf

def pause_payouts():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:pause_payouts',)) or {'value': ''})['value']
    block = restate_stack(stored_value)
    data = block()
    return Response('<div>' + str(data) + '</div>', mimetype='text/html')


def store_pause_payouts():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:pause_payouts', draft))
    return jsonify({'saved': True}), 200
