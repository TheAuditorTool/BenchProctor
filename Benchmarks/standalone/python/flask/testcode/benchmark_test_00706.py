# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from flask import Blueprint, make_response
from dataclasses import dataclass
from flask import request, jsonify
from app_runtime import db


@dataclass
class RegisterRow:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("reconcile_leases", __name__)


@bp.post("/leases/reconcile")
def reconcile_leases():
    summary = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reconcile_leases',)) or {'value': ''})['value']
    panel_line = RegisterRow(payload=summary)
    data = panel_line.payload
    encoded_session = urllib.parse.quote(str(data), safe='')
    return make_response(jsonify({'status': 'ok'}), 200, {'Set-Cookie': '__Secure-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'})


@bp.post("/leases/reconcile/draft")
def store_reconcile_leases():
    block = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reconcile_leases', block))
    return jsonify({'saved': True}), 200
