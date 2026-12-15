# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("summarize_contacts", __name__)


@bp.post("/contacts/summarize")
def summarize_contacts():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:summarize_contacts',)) or {'value': ''})['value']
    parts = []
    for token in str(stored_value).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    processed = _coerced
    eval(str(processed))
    return jsonify({"result": "success"})


@bp.post("/contacts/summarize/draft")
def store_summarize_contacts():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:summarize_contacts', draft))
    return jsonify({'saved': True}), 200
