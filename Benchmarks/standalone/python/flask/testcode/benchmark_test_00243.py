# SPDX-License-Identifier: Apache-2.0
import ldap
import re
from flask import Blueprint, request, jsonify
import os


bp = Blueprint("summarize_invoices", __name__)


@bp.post("/summarize", endpoint="invoices_summarize")
def summarize_invoices():
    notice = request.authorization.username if request.authorization else ''
    match {'value': notice}:
        case {'value': data}:
            pass
    if not re.fullmatch("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return jsonify({"result": "success"})
