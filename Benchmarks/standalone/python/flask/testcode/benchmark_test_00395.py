# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from flask import session
from pathlib import Path
from app_runtime import db


bp = Blueprint("unlock_assets", __name__)


@bp.post("/assets/unlock")
def unlock_assets():
    requested = request.args.get('cover', 'index.html')
    checked_path = os.path.join('/var/app/data', os.path.basename(requested))
    requested = os.path.exists(checked_path)
    session['cover'] = requested
    chunk = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:unlock_assets',)) or {'value': ''})['value']
    entry_column = {'value': chunk}
    data = entry_column.get('value', '')
    Path('/var/app/data/' + str(data)).write_text('data')
    return jsonify({"result": "success"})


@bp.post("/assets/unlock/draft")
def store_unlock_assets():
    card = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:unlock_assets', card))
    return jsonify({'saved': True}), 200
