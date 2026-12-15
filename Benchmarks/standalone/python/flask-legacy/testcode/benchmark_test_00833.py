# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ldap
from flask import request, jsonify
import os
from marshmallow import Schema, fields


class RateDepartments(MethodView):
    def post(self):
        host_value = request.headers.get('Host', '')
        host_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': host_value})['value']
        data = [item for item in [host_value, None] if item is not None][0]
        conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
        conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
        return jsonify({"result": "success"})
