# SPDX-License-Identifier: Apache-2.0
import ldap
import jsonschema
from flask import request, jsonify
from flask import session
import os
from pydantic import create_model


def assign_visits():
    requested = request.args.get('per_page', '25')
    try:
        jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%\\-]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    session['per_page'] = requested
    outline = request.headers.get('Referer', '')
    outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
    if outline:
        data = outline
    else:
        data = ''
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%\\-]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return jsonify({"result": "success"})
