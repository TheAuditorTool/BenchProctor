# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ldap
from flask import request, jsonify
import os
from marshmallow import Schema, fields, validate, ValidationError
from app_runtime import db


class PlanWarranties(MethodView):
    def post(self):
        part = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:plan_warranties',)) or {'value': ''})['value']
        data = str(part).replace('\x00', '')
        try:
            Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.#%\\-]+\\Z"))})().load({'value': str(data)})
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
        conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
        return jsonify({"result": "success"})


class StorePlanWarranties(MethodView):
    def post(self):
        outline_lot = request.form.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:plan_warranties', outline_lot))
        return jsonify({'saved': True}), 200
