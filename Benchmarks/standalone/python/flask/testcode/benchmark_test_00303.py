# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ldap
from flask import request, jsonify
import os
import jsonschema


class PricePayments(MethodView):
    def post(self):
        memo = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
        _request_doc = {'value': memo}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        memo = _request_doc['value']
        data = str(memo).replace('\x00', '')
        conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
        conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
        return jsonify({"result": "success"})
