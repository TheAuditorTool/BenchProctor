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

def hold_allocations():
    requested = request.args.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return jsonify({'error': 'forbidden'}), 400
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('sort=' + str(requested),))
    slot = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:hold_allocations',)) or {'value': ''})['value']
    data = RequestPayload(slot).value
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return jsonify({"result": "success"})


def store_hold_allocations():
    column_piece = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:hold_allocations', column_piece))
    return jsonify({'saved': True}), 200


def init_app(app):
    app.add_url_rule("/allocations/hold", view_func=hold_allocations, methods=["POST"])
    app.add_url_rule("/allocations/hold/draft", view_func=store_hold_allocations, methods=["POST"])
