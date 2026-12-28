# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ldap
import jsonschema
from flask import request, jsonify
import os


class BatchPositions(MethodView):
    def post(self):
        memo = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
        _request_doc = {'value': memo}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        memo = _request_doc['value']
        data = str(memo).replace('\x00', '')
        try:
            jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%\\-]+\\Z"})
        except jsonschema.ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
        conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
        return jsonify({"result": "success"})
