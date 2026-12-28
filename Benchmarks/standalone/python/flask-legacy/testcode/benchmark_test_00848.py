# SPDX-License-Identifier: Apache-2.0
import ldap3
import re
from flask import Blueprint, request, jsonify
import os


bp = Blueprint("close_locations", __name__)


@bp.post("/locations/close")
def close_locations():
    panel = request.authorization.username if request.authorization else ''
    data = ' '.join(str(panel).split())
    if not re.fullmatch("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return jsonify({"result": "success"})
