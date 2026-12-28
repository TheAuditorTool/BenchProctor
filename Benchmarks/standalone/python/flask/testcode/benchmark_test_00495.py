# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from flask import session
import re
from pathlib import Path
from app_runtime import db


bp = Blueprint("assign_workorders", __name__)


@bp.post("/workorders/assign")
def assign_workorders():
    requested = request.args.get('cover', 'index.html')
    checked_path = os.path.join('/var/app/data', os.path.basename(requested))
    requested = os.path.exists(checked_path)
    session['cover'] = requested
    strip = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:assign_workorders',)) or {'value': ''})['value']
    field_part = {'value': strip}
    data = field_part.get('value', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    Path('/var/app/data/' + str(data)).write_text('data')
    return jsonify({"result": "success"})


@bp.post("/workorders/assign/draft")
def store_assign_workorders():
    card = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:assign_workorders', card))
    return jsonify({'saved': True}), 200
