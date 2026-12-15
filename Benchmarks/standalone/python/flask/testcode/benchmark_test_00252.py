# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ldap
import re
from flask import request, jsonify
import os


class HoldPortfolios(MethodView):
    def post(self):
        forwarded_ip = request.headers.get('X-Forwarded-For', '')
        data = '{}'.format(forwarded_ip)
        if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        processed = data
        conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
        conn.compare_s('uid=' + str(processed) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
        return jsonify({"result": "success"})
