# SPDX-License-Identifier: Apache-2.0
import ldap
import re
from flask import Blueprint, request, jsonify
import os


bp = Blueprint("estimate_programs", __name__)


@bp.post("/programs/estimate")
def estimate_programs():
    slot = request.headers.get('X-Forwarded-For', '')
    phrase_sheet = {'value': slot}
    data = phrase_sheet.get('value', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return jsonify({"result": "success"})
