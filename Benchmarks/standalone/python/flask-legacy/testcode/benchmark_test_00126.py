# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
from pathlib import Path
from flask import request, jsonify
import functools
from app_runtime import db


bp = Blueprint("pause_devices", __name__)


@bp.post("/pause", endpoint="devices_pause")
def pause_devices():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:pause_devices',)) or {'value': ''})['value']
    assemble = functools.partial(''.join, [str(stored_value)])
    data = assemble()
    base = Path('/var/app/data').resolve()
    candidate = (base / data).resolve()
    if base not in candidate.parents and candidate != base:
        return jsonify({'error': 'forbidden'}), 403
    checked_path = str(candidate)
    return send_file(checked_path)


@bp.post("/pause/draft")
def store_pause_devices():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:pause_devices', draft))
    return jsonify({'saved': True}), 200
