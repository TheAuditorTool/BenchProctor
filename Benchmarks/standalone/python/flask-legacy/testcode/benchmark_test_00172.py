# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("schedule_listings", __name__)


@bp.post("/listings/schedule")
def schedule_listings():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:schedule_listings',)) or {'value': ''})['value']
    data = '%s' % str(stored_value)
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return jsonify({'record': dict(record) if record else None}), 200


@bp.post("/listings/schedule/draft")
def store_schedule_listings():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:schedule_listings', draft))
    return jsonify({'saved': True}), 200
