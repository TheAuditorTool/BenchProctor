# SPDX-License-Identifier: Apache-2.0
import ldap
from flask import Blueprint, request, jsonify
import os
import jsonschema


bp = Blueprint("publish_customers", __name__)


@bp.post("/publish", endpoint="customers_publish")
def publish_customers():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    _request_doc = {'value': nested_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    nested_value = _request_doc['value']
    page = request.args.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(nested_value) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return jsonify({"result": "success", "page": page})
