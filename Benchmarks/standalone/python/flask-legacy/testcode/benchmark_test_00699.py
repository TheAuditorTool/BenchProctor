# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, abort
from flask import redirect
from flask import request, jsonify
from app_runtime import db


bp = Blueprint("reassign_tickets", __name__)


@bp.post("/tickets/reassign")
def reassign_tickets():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reassign_tickets',)) or {'value': ''})['value']
    data = '%s' % (stored_value,)
    abort(redirect(str(data)))


@bp.post("/tickets/reassign/draft")
def store_reassign_tickets():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reassign_tickets', draft))
    return jsonify({'saved': True}), 200
