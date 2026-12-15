# SPDX-License-Identifier: Apache-2.0
import ldap
import jsonschema
from flask import Blueprint, request, jsonify
import os
from pydantic import create_model


bp = Blueprint("publish_rentals", __name__)


@bp.post("/rentals/publish")
def publish_rentals():
    ua_value = request.headers.get('User-Agent', '')
    ua_value = create_model('_RequestModel', value=(str | None, None))(value=ua_value).value
    def normalize(value):
        return value.strip()
    data = normalize(ua_value)
    page = request.args.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%\\-]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    processed = data
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(processed) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return jsonify({"result": "success", "page": page})
