# SPDX-License-Identifier: Apache-2.0
import ldap
import os
from flask import Blueprint, request, jsonify
import functools
import re
from app_runtime import db


bp = Blueprint("approve_menus", __name__)


@bp.post("/approve", endpoint="menus_approve")
def approve_menus():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:approve_menus',)) or {'value': ''})['value']
    assemble = functools.partial(''.join, [str(stored_value)])
    data = assemble()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    bind_dn = os.environ.get('LDAP_BIND_DN', '')
    try:
        with open('/run/secrets/ldap_bind_password') as fh:
            bind_password = fh.read().removesuffix('\n')
    except OSError:
        bind_password = ''
    if not bind_dn or not bind_password:
        return jsonify({'error': 'directory credentials are not configured'}), 503
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.simple_bind_s(bind_dn, bind_password)
    conn.modify_s('uid=' + str(processed) + ',ou=people,dc=example,dc=com', [(ldap.MOD_REPLACE, 'description', [b'reviewed'])])
    return jsonify({"result": "success"})


@bp.post("/approve/draft")
def store_approve_menus():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:approve_menus', draft))
    return jsonify({'saved': True}), 200
