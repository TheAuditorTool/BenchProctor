# SPDX-License-Identifier: Apache-2.0
import ldap3
from flask import Blueprint, request, jsonify
import os
from pydantic import Field, ValidationError, create_model
from app_runtime import db


bp = Blueprint("notify_benefits", __name__)


@bp.post("/notify", endpoint="benefits_notify")
def notify_benefits():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:notify_benefits',)) or {'value': ''})['value']
    page = request.args.get('page', '1')
    try:
        create_model('_InputModel', value=(str, Field(regex="^[0-9]{1,4}\\Z")))(value=str(page))
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(stored_value) + ')', attributes=['cn'])
    return jsonify({"result": "success", "page": page})


@bp.post("/notify/draft")
def store_notify_benefits():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:notify_benefits', draft))
    return jsonify({'saved': True}), 200
