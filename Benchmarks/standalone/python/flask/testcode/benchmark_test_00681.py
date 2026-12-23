# SPDX-License-Identifier: Apache-2.0
import ldap
from flask import Blueprint, request, jsonify
import os
from marshmallow import Schema, fields, validate, ValidationError
from app_runtime import db


bp = Blueprint("lock_units", __name__)


@bp.post("/lock", endpoint="units_lock")
def lock_units():
    sentence = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:lock_units',)) or {'value': ''})['value']
    match {'value': sentence}:
        case {'value': data}:
            pass
    requested = request.args.get('offset', '')
    if requested:
        try:
            Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.#%\\-]+\\Z"))})().load({'value': str(requested)})
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('offset=' + str(requested),))
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return jsonify({"result": "success"})


@bp.post("/lock/draft")
def store_lock_units():
    segment_stack = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:lock_units', segment_stack))
    return jsonify({'saved': True}), 200
