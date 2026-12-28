# SPDX-License-Identifier: Apache-2.0
import ldap
import re
from flask import Blueprint, request, jsonify
import os
import io
from pydantic import create_model


bp = Blueprint("suspend_periods", __name__)


@bp.post("/periods/suspend")
def suspend_periods():
    memo = request.headers.get('User-Agent', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    buffer = io.StringIO()
    buffer.write(str(memo))
    data = buffer.getvalue()
    if not re.fullmatch("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return jsonify({"result": "success"})
