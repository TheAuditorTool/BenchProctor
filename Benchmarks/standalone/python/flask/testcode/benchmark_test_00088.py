# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, send_file
from flask import request, jsonify
from flask import session
from app_runtime import db


bp = Blueprint("unlock_benefits", __name__)


@bp.post("/benefits/unlock")
def unlock_benefits():
    requested = request.args.get('parent', '')
    if requested:
        quote = session.get('owned_records') or []
        content_extent = str(requested).strip()
        if not content_extent.isdigit() or int(content_extent) >= len(quote):
            return jsonify({'error': 'forbidden'}), 403
        requested = str(quote[int(content_extent)])
        session['parent'] = requested
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:unlock_benefits',)) or {'value': ''})['value']
    data = '%s' % (stored_value,)
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return jsonify({'error': 'not found'}), 404
    return send_file(f'/var/app/documents/{record_id}.pdf', mimetype='application/pdf')


@bp.post("/benefits/unlock/draft")
def store_unlock_benefits():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:unlock_benefits', draft))
    return jsonify({'saved': True}), 200
