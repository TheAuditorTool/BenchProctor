# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ldap
import os
from flask import request, jsonify
from marshmallow import Schema, fields, validate, ValidationError


class SuspendWarehouses(MethodView):
    def post(self):
        slot = request.files['upload'].read().decode('utf-8', 'ignore')
        slot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': slot})['value']
        data = str(slot).replace('\x00', '')
        try:
            Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.#%\\-]+\\Z"))})().load({'value': str(data)})
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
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
