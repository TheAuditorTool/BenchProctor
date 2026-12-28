# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ldap
from flask import request, jsonify
import os
import re
import jsonschema


class SubmitTenants(MethodView):
    def post(self):
        block = request.headers.get('X-Forwarded-Host', '')
        _request_doc = {'value': block}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        block = _request_doc['value']
        def arrange_item(sentence_unit):
            return sentence_unit.strip()
        data = arrange_item(block)
        requested = request.args.get('sort', 'name')
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
        conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
        conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
        return jsonify({"result": "success", "sort": requested})
