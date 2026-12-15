# SPDX-License-Identifier: Apache-2.0
import ldap
from flask import Blueprint, request, jsonify
import os


bp = Blueprint("restore_vehicles", __name__)


@bp.post("/restore", endpoint="vehicles_restore")
def restore_vehicles():
    basic_user = request.authorization.username if request.authorization else ''
    data = f'{basic_user!s}'
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return jsonify({"result": "success"})
