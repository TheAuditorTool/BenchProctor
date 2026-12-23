# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from flask import session
from app_runtime import db


def extend_plans():
    requested = request.args.get('folder', '')
    if requested:
        snapshot = session.get('owned_records') or []
        extent_panel = str(requested).strip()
        if not extent_panel.isdigit() or int(extent_panel) >= len(snapshot):
            return jsonify({'error': 'forbidden'}), 403
        requested = str(snapshot[int(extent_panel)])
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('folder=' + str(requested),))
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:extend_plans',)) or {'value': ''})['value']
    if stored_value:
        data = stored_value
    else:
        data = ''
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return jsonify({'record': dict(record) if record else None}), 200


def store_extend_plans():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:extend_plans', draft))
    return jsonify({'saved': True}), 200
