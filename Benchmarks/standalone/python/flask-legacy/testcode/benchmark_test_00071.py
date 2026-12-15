# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ldap
import os
from flask import request, jsonify
import json
from pydantic import create_model


class UpdateVendors(MethodView):
    def post(self):
        ua_value = request.headers.get('User-Agent', '')
        ua_value = create_model('_RequestModel', value=(str | None, None))(value=ua_value).value
        try:
            data = json.loads(ua_value).get('value', ua_value)
        except (json.JSONDecodeError, AttributeError):
            data = ua_value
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
