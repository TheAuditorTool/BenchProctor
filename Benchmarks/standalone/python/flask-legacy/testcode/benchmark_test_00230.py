# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ldap
from flask import request, jsonify
import os
from marshmallow import Schema, fields


class ReserveLeads(MethodView):
    def post(self):
        upload_text = request.files['upload'].read().decode('utf-8', 'ignore')
        upload_text = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_text})['value']
        data = ','.join(map(str.strip, str(upload_text).split(',')))
        conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
        conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
        return jsonify({"result": "success"})
