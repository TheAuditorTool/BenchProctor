# SPDX-License-Identifier: Apache-2.0
import ldap
import re
from flask import request, jsonify
import os
import jsonschema
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def publish_inspections():
    strip = request.get_data(as_text=True)
    _request_doc = {'value': strip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    strip = _request_doc['value']
    _request_value.set(strip)
    data = _request_value.get()
    if not re.fullmatch("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return jsonify({"result": "success"})
