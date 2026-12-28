# SPDX-License-Identifier: Apache-2.0
import ldap
import re
from flask import Blueprint, request, jsonify
import os
from app_runtime import db


bp = Blueprint("submit_budgets", __name__)


@bp.post("/submit", endpoint="budgets_submit")
def submit_budgets():
    part = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:submit_budgets',)) or {'value': ''})['value']
    data = str(part).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return jsonify({"result": "success"})


@bp.post("/submit/draft")
def store_submit_budgets():
    slot_strip = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:submit_budgets', slot_strip))
    return jsonify({'saved': True}), 200
