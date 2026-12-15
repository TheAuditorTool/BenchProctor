# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import ctypes
from app_runtime import db


bp = Blueprint("duplicate_jobs", __name__)


@bp.post("/jobs/duplicate")
def duplicate_jobs():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:duplicate_jobs',)) or {'value': ''})['value']
    match {'value': stored_value}:
        case {'value': data}:
            pass
    requested = int(str(data))
    wrapped = ctypes.c_int32(requested + 1).value
    return jsonify({'wrapped': wrapped}), 200


@bp.post("/jobs/duplicate/draft")
def store_duplicate_jobs():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:duplicate_jobs', draft))
    return jsonify({'saved': True}), 200
