# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ldap
from flask import request, jsonify
import os


class TrackDonations(MethodView):
    def post(self):
        part = request.headers.get('X-Forwarded-For', '')
        segment_sheet = {'value': part}
        data = segment_sheet.get('value', '')
        conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
        conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
        return jsonify({"result": "success"})
