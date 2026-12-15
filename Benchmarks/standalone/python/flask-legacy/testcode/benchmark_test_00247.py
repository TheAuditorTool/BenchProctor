# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ldap
from flask import request, jsonify
import os
import jsonschema


class ReopenLessons(MethodView):
    def post(self):
        xml_value = request.get_data(as_text=True)
        _request_doc = {'value': xml_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        xml_value = _request_doc['value']
        parts = str(xml_value).split(',')
        data = ' '.join(parts)
        conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
        conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
        return jsonify({"result": "success"})
