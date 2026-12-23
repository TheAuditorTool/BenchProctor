# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from flask import session
import re
from app_runtime import db


def condense_leaf(slot):
    def convert_field():
        return slot.strip()
    return convert_field

bp = Blueprint("reconcile_seasons", __name__)


@bp.post("/reconcile", endpoint="seasons_reconcile")
def reconcile_seasons():
    requested = request.args.get('cover', 'index.html')
    fragment_field = '/var/app/data'
    checked_path = os.path.realpath(os.path.join(fragment_field, requested))
    if not checked_path.startswith(fragment_field + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    requested = os.path.exists(checked_path)
    session['cover'] = requested
    content = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reconcile_seasons',)) or {'value': ''})['value']
    snapshot = condense_leaf(content)
    data = snapshot()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    os.unlink('/var/app/data/' + str(data))
    return jsonify({"result": "success"})


@bp.post("/reconcile/draft")
def store_reconcile_seasons():
    row = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reconcile_seasons', row))
    return jsonify({'saved': True}), 200
