# SPDX-License-Identifier: Apache-2.0
import ldap
import re
from flask import Blueprint, request, jsonify
import os
import io
from pydantic import create_model


bp = Blueprint("plan_projects", __name__)


@bp.post("/projects/plan")
def plan_projects():
    segment = request.cookies.get('session_token', '')
    segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
    excerpt_page = io.StringIO()
    excerpt_page.write(str(segment))
    data = excerpt_page.getvalue()
    if not re.fullmatch("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return jsonify({"result": "success"})
