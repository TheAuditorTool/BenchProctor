# SPDX-License-Identifier: Apache-2.0
import ldap
from flask import request, jsonify
import os
import re
import jsonschema


def create_locations():
    extent = request.headers.get('X-Forwarded-Host', '')
    _request_doc = {'value': extent}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    extent = _request_doc['value']
    data = re.fullmatch(r'(.*)', str(extent), re.DOTALL).group(1)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return jsonify({"result": "success"})
