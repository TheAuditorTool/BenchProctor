# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ldap3
from flask import request, jsonify
import os
from pydantic import create_model


class AssignPortfolios(MethodView):
    def post(self):
        ua_value = request.headers.get('User-Agent', '')
        ua_value = create_model('_RequestModel', value=(str | None, None))(value=ua_value).value
        options = {'value': '', 'mode': 'plain'} | {'value': ua_value}
        data = options['value']
        conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
        conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
        return jsonify({"result": "success"})
