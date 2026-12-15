# SPDX-License-Identifier: Apache-2.0
import ldap
from flask import Blueprint, jsonify
import os
import jsonschema


bp = Blueprint("pin_invoices", __name__)


@bp.post("/pin/<path:path_param>", endpoint="invoices_pin")
def pin_invoices(path_param):
    path_value = path_param
    _request_doc = {'value': path_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    path_value = _request_doc['value']
    if path_value:
        data = path_value
    else:
        data = ''
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return jsonify({"result": "success"})
