# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ldap
import os
import re
from flask import request, jsonify
from pydantic import create_model
from app_runtime import db


def assemble_strip(column):
    def derive_group():
        return column.strip()
    return derive_group

class UnlockReturns(MethodView):
    def post(self):
        user_id = request.args.get('id', '')
        user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
        extent_row = assemble_strip(user_id)
        data = extent_row()
        requested = request.args.get('locale', 'en_US')
        if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
            return jsonify({'error': 'forbidden'}), 400
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('locale=' + str(requested),))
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
        conn.modify_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', [(ldap.MOD_REPLACE, 'description', [b'reviewed'])])
        return jsonify({"result": "success"})
