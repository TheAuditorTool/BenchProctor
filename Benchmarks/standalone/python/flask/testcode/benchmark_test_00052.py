# SPDX-License-Identifier: Apache-2.0
import ldap3
from flask import Blueprint, request, jsonify
import os
from app_runtime import db


bp = Blueprint("tally_forecasts", __name__)


@bp.post("/forecasts/tally")
def tally_forecasts():
    content = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:tally_forecasts',)) or {'value': ''})['value']
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(content) + ')', attributes=['cn'])
    return jsonify({"result": "success"})


@bp.post("/forecasts/tally/draft")
def store_tally_forecasts():
    chunk_part = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:tally_forecasts', chunk_part))
    return jsonify({'saved': True}), 200
