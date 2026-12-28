# SPDX-License-Identifier: Apache-2.0
import ldap
from flask import Blueprint, request, jsonify
import os
import re
from pydantic import create_model


def rework_batch(block):
    def adapt_part():
        return block.strip()
    return adapt_part

bp = Blueprint("pause_dispatches", __name__)


@bp.post("/pause", endpoint="dispatches_pause")
def pause_dispatches():
    element_entry = request.cookies.get('session_token', '')
    element_entry = create_model('_RequestModel', value=(str | None, None))(value=element_entry).value
    notice = rework_batch(element_entry)
    data = notice()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return jsonify({"result": "success"})
