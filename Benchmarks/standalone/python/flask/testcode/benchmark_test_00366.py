# SPDX-License-Identifier: Apache-2.0
import ldap3
from flask import Blueprint, request, jsonify
import os
import re
from pydantic import create_model


bp = Blueprint("prioritize_receipts", __name__)


@bp.post("/prioritize", endpoint="receipts_prioritize")
def prioritize_receipts():
    section = request.args.get('id', '')
    section = create_model('_RequestModel', value=(str | None, None))(value=section).value
    data = str(section).replace('\x00', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return jsonify({"result": "success"})
