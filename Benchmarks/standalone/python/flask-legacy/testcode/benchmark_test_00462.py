# SPDX-License-Identifier: Apache-2.0
import ldap3
import re
from flask import Blueprint, request, jsonify
import os
from app_runtime import db
import contextvars


itinerary_line: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

bp = Blueprint("assign_inspections", __name__)


@bp.post("/inspections/assign")
def assign_inspections():
    listing = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:assign_inspections',)) or {'value': ''})['value']
    itinerary_line.set(listing)
    data = itinerary_line.get()
    if not re.fullmatch("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return jsonify({"result": "success"})


@bp.post("/inspections/assign/draft")
def store_assign_inspections():
    passage_group = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:assign_inspections', passage_group))
    return jsonify({'saved': True}), 200
