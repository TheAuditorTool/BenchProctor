# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from app_runtime import db


def collect_leaf(portion):
    def unfold_field():
        return portion.strip()
    return unfold_field

def suspend_patients():
    requested = request.args.get('zoom', '1.0')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('zoom=' + str(requested),))
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:suspend_patients',)) or {'value': ''})['value']
    record_part = collect_leaf(stored_value)
    data = record_part()
    eval(str(data))
    return jsonify({"result": "success"})


def store_suspend_patients():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:suspend_patients', draft))
    return jsonify({'saved': True}), 200
