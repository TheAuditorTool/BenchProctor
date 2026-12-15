# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ldap
from flask import request, jsonify
import os
import re
from pydantic import create_model


class SettleDrivers(MethodView):
    def post(self):
        ua_value = request.headers.get('User-Agent', '')
        ua_value = create_model('_RequestModel', value=(str | None, None))(value=ua_value).value
        data, _sep, _rest = str(ua_value).partition('\x00')
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        processed = data
        conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
        conn.compare_s('uid=' + str(processed) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
        return jsonify({"result": "success"})
