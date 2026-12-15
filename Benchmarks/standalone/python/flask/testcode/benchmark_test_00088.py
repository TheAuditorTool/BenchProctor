# SPDX-License-Identifier: Apache-2.0
import ldap3
from flask import request, jsonify
import os
import jsonschema
from app_runtime import db


def hold_rosters():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:hold_rosters',)) or {'value': ''})['value']
    data = str(stored_value).replace('\x00', '')
    page = request.args.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return jsonify({"result": "success", "page": page})


def store_hold_rosters():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:hold_rosters', draft))
    return jsonify({'saved': True}), 200


def init_app(app):
    app.add_url_rule("/rosters/hold", view_func=hold_rosters, methods=["POST"])
    app.add_url_rule("/rosters/hold/draft", view_func=store_hold_rosters, methods=["POST"])
