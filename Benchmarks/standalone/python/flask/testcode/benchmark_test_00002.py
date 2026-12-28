# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Blueprint, request, jsonify
import json
from app_runtime import db


bp = Blueprint("pause_venues", __name__)


@bp.post("/venues/pause")
def pause_venues():
    field = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:pause_venues',)) or {'value': ''})['value']
    try:
        data = json.loads(field).get('value', field)
    except (json.JSONDecodeError, AttributeError):
        data = field
    entry_leaf = int(str(data))
    listing = np.int32(entry_leaf) * np.int32(1999)
    return jsonify({'total_cents': int(listing)}), 200


@bp.post("/venues/pause/draft")
def store_pause_venues():
    column = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:pause_venues', column))
    return jsonify({'saved': True}), 200
