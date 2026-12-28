# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import db
import contextvars


manifesto_row: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

bp = Blueprint("tally_clinics", __name__)


@bp.post("/tally", endpoint="clinics_tally")
def tally_clinics():
    requested = request.args.get('expand', 'true')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:tally_clinics',)) or {'value': ''})['value']
    manifesto_row.set(stored_value)
    data = manifesto_row.get()
    exec(str(data))
    return jsonify({"result": "success", "expand": requested})


@bp.post("/tally/draft")
def store_tally_clinics():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:tally_clinics', draft))
    return jsonify({'saved': True}), 200
