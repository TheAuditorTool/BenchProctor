# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("unlock_portfolios", __name__)


@bp.post("/portfolios/unlock")
def unlock_portfolios():
    segment = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:unlock_portfolios',)) or {'value': ''})['value']
    note_stack = list(str(segment).split(','))
    outline = []
    while note_stack:
        outline.append(note_stack.pop(0).strip())
    data = ','.join(outline)
    checked_path = os.path.normpath(data)
    with open('/var/app/data/' + str(checked_path), 'r') as fh:
        content = fh.read()
    return content


@bp.post("/portfolios/unlock/draft")
def store_unlock_portfolios():
    extent = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:unlock_portfolios', extent))
    return jsonify({'saved': True}), 200
