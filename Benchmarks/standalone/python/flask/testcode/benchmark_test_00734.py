# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ldap
from flask import jsonify
import os
import jsonschema


class BatchAccounts(MethodView):
    def post(self, path_param):
        path_value = path_param
        _request_doc = {'value': path_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        path_value = _request_doc['value']
        strip_value = lambda v: v.strip()
        data = strip_value(path_value)
        conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
        conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
        return jsonify({"result": "success"})
