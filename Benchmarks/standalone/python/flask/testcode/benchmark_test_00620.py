# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("track_milestones", __name__)


@bp.post("/track", endpoint="milestones_track")
def track_milestones():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:track_milestones',)) or {'value': ''})['value']
    if stored_value:
        data = stored_value
    else:
        data = ''
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    processed = _coerced
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('verified_account', ?)", (str(processed),))
    return jsonify({"result": "success"})


@bp.post("/track/draft")
def store_track_milestones():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:track_milestones', draft))
    return jsonify({'saved': True}), 200
