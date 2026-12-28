# SPDX-License-Identifier: Apache-2.0
import ldap
import re
from flask import Blueprint, request, jsonify
import os
import io
from pydantic import create_model


bp = Blueprint("create_drivers", __name__)


@bp.post("/drivers/create")
def create_drivers():
    content = request.headers.get('User-Agent', '')
    content = create_model('_RequestModel', value=(str | None, None))(value=content).value
    buffer = io.StringIO()
    buffer.write(str(content))
    data = buffer.getvalue()
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return jsonify({"result": "success"})
