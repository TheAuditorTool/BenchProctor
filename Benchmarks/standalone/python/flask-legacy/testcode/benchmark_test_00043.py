# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ldap3
import jsonschema
from flask import request, jsonify
import os
from app_runtime import db
import contextvars


manifesto_field: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

class ListPrescriptions(MethodView):
    def post(self):
        fragment = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:list_prescriptions',)) or {'value': ''})['value']
        manifesto_field.set(fragment)
        data = manifesto_field.get()
        try:
            jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%\\-]+\\Z"})
        except jsonschema.ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
        conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
        return jsonify({"result": "success"})


class StoreListPrescriptions(MethodView):
    def post(self):
        segment_panel = request.form.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:list_prescriptions', segment_panel))
        return jsonify({'saved': True}), 200
