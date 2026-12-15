# SPDX-License-Identifier: Apache-2.0
import ldap
from flask import Blueprint, request, jsonify
import os
import jsonschema


bp = Blueprint("extend_promotions", __name__)


@bp.post("/extend", endpoint="promotions_extend")
def extend_promotions():
    xml_value = request.get_data(as_text=True)
    _request_doc = {'value': xml_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    xml_value = _request_doc['value']
    options = {'value': '', 'mode': 'plain'} | {'value': xml_value}
    data = options['value']
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return jsonify({"result": "success"})
