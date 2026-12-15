# SPDX-License-Identifier: Apache-2.0
import ldap
from flask import Blueprint, request, jsonify
import os


bp = Blueprint("cancel_programs", __name__)


@bp.post("/programs/cancel")
def cancel_programs():
    forwarded_ip = request.headers.get('X-Forwarded-For', '')
    match {'value': forwarded_ip}:
        case {'value': data}:
            pass
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return jsonify({"result": "success"})
