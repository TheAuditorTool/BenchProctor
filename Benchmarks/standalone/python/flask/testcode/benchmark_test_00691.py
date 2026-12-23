# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
from app_runtime import db


bp = Blueprint("show_contracts", __name__)


@bp.post("/contracts/show")
def show_contracts():
    requested = request.args.get('folder', '')
    if requested:
        quote = session.get('owned_records') or []
        field_lot = str(requested).strip()
        if not field_lot.isdigit() or int(field_lot) >= len(quote):
            return jsonify({'error': 'forbidden'}), 403
        requested = str(quote[int(field_lot)])
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('folder=' + str(requested),))
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:show_contracts',)) or {'value': ''})['value']
    if stored_value:
        data = stored_value
    else:
        data = ''
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    if record is None or record['owner'] != session.get('user'):
        return jsonify({'error': 'forbidden'}), 403
    return jsonify({'record': dict(record) if record else None}), 200


@bp.post("/contracts/show/draft")
def store_show_contracts():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:show_contracts', draft))
    return jsonify({'saved': True}), 200
