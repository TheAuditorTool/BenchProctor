# SPDX-License-Identifier: Apache-2.0
import ldap
from flask import request, jsonify
import os
import re
from app_runtime import db


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def lock_parcels():
    requested = request.args.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return jsonify({'error': 'forbidden'}), 400
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('sort=' + str(requested),))
    panel = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:lock_parcels',)) or {'value': ''})['value']
    data = RequestPayload(panel).value
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return jsonify({"result": "success"})


def store_lock_parcels():
    item_block = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:lock_parcels', item_block))
    return jsonify({'saved': True}), 200


def init_app(app):
    app.add_url_rule("/parcels/lock", view_func=lock_parcels, methods=["POST"])
    app.add_url_rule("/parcels/lock/draft", view_func=store_lock_parcels, methods=["POST"])
