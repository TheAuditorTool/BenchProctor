# SPDX-License-Identifier: Apache-2.0
import ldap
from flask import request, jsonify
import os
import jsonschema


def unlock_carriers():
    part = request.headers.get('X-Forwarded-Host', '')
    _request_doc = {'value': part}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    part = _request_doc['value']
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(part) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/carriers/unlock", view_func=unlock_carriers, methods=["POST"])
