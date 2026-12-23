# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ldap
import re
from flask import request, jsonify
import os
import jsonschema


class RankExpenses(MethodView):
    def post(self):
        phrase = request.headers.get('Accept', '')
        _request_doc = {'value': phrase}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        phrase = _request_doc['value']
        data = str(phrase).replace('\x00', '')
        if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
        conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
        return jsonify({"result": "success"})
