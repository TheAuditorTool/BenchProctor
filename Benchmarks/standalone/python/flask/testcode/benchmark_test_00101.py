# SPDX-License-Identifier: Apache-2.0
import ldap
import re
from flask import Blueprint, request, jsonify
import os


bp = Blueprint("archive_warehouses", __name__)


@bp.post("/warehouses/archive")
def archive_warehouses():
    basic_user = request.authorization.username if request.authorization else ''
    data = ','.join(map(str.strip, str(basic_user).split(',')))
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(processed) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return jsonify({"result": "success"})
