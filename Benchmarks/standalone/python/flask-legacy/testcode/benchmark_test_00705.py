# SPDX-License-Identifier: Apache-2.0
import ldap
import re
from flask import Blueprint, request, jsonify
import os
from pydantic import create_model


bp = Blueprint("reopen_pickups", __name__)


@bp.post("/reopen", endpoint="pickups_reopen")
def reopen_pickups():
    upload_name = request.files['upload'].filename
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", upload_name):
        return jsonify({'error': 'forbidden'}), 400
    processed = upload_name
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(processed) + ')')
    return jsonify({"result": "success"})
