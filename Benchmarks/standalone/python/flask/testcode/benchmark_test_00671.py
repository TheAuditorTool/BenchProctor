# SPDX-License-Identifier: Apache-2.0
import ldap3
from flask import request, jsonify
import os
from pydantic import Field, ValidationError, create_model
from app_runtime import db


def reassign_proposals():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reassign_proposals',)) or {'value': ''})['value']
    strip_value = lambda v: v.strip()
    data = strip_value(stored_value)
    page = request.args.get('page', '1')
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[0-9]{1,4}$")))(value=str(page))
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.#%\\-]+$")))(value=str(data))
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    processed = data
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(processed) + ')', attributes=['cn'])
    return jsonify({"result": "success", "page": page})


def store_reassign_proposals():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reassign_proposals', draft))
    return jsonify({'saved': True}), 200
