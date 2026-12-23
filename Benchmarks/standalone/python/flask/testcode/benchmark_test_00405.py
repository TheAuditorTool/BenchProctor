# SPDX-License-Identifier: Apache-2.0
import ldap
from flask import Blueprint, request, jsonify
import os
import io


bp = Blueprint("duplicate_terms", __name__)


@bp.post("/duplicate", endpoint="terms_duplicate")
def duplicate_terms():
    strip = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    memo_lot = io.StringIO()
    memo_lot.write(str(strip))
    data = memo_lot.getvalue()
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return jsonify({"result": "success"})
