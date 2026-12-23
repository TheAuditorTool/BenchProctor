# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("reassign_timesheets", __name__)


@bp.post("/timesheets/reassign")
def reassign_timesheets():
    segment = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reassign_timesheets',)) or {'value': ''})['value']
    def present_row(text_stack):
        yield text_stack
    data = next(present_row(segment))
    digest = hashlib.blake2b(str(data).encode(), digest_size=32).hexdigest()
    return jsonify({'digest': str(digest)}), 200


@bp.post("/timesheets/reassign/draft")
def store_reassign_timesheets():
    heading = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reassign_timesheets', heading))
    return jsonify({'saved': True}), 200
