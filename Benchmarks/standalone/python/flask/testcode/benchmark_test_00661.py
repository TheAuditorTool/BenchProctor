# SPDX-License-Identifier: Apache-2.0
import ldap3
import re
from flask import Blueprint, request, jsonify
import os
from pydantic import create_model


bp = Blueprint("batch_tasks", __name__)


@bp.post("/tasks/batch")
def batch_tasks():
    section = request.args.get('id', '')
    section = create_model('_RequestModel', value=(str | None, None))(value=section).value
    data = str(section).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return jsonify({"result": "success"})
