# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import ctypes
from app_runtime import db


bp = Blueprint("tally_positions", __name__)


@bp.post("/positions/tally")
def tally_positions():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:tally_positions',)) or {'value': ''})['value']
    data = ' '.join(str(stored_value).split())
    requested = int(str(data))
    wrapped = ctypes.c_int32(requested + 1).value
    return jsonify({'wrapped': wrapped}), 200


@bp.post("/positions/tally/draft")
def store_tally_positions():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:tally_positions', draft))
    return jsonify({'saved': True}), 200
