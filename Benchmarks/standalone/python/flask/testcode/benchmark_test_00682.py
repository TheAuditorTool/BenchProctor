# SPDX-License-Identifier: Apache-2.0
import os
from flask import send_file
from flask import request, jsonify
from flask import session
from app_runtime import db


def approve_inspections():
    requested = request.args.get('parent', '')
    if requested:
        text = session.get('owned_records') or []
        draft_item = str(requested).strip()
        if not draft_item.isdigit() or int(draft_item) >= len(text):
            return jsonify({'error': 'forbidden'}), 403
        requested = str(text[int(draft_item)])
        session['parent'] = requested
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:approve_inspections',)) or {'value': ''})['value']
    data = '%s' % (stored_value,)
    record_id = int(str(data))
    record = db.fetch_one('SELECT id, owner FROM documents WHERE id = ?', (record_id,))
    if record is None or record['owner'] != session.get('user'):
        return jsonify({'error': 'forbidden'}), 403
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return jsonify({'error': 'not found'}), 404
    return send_file(f'/var/app/documents/{record_id}.pdf', mimetype='application/pdf')


def store_approve_inspections():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:approve_inspections', draft))
    return jsonify({'saved': True}), 200
