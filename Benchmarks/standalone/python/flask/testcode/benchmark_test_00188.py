# SPDX-License-Identifier: Apache-2.0
import ldap
import re
from flask import Blueprint, request, jsonify
import os
from pydantic import create_model
from app_runtime import db


bp = Blueprint("reserve_branches", __name__)


@bp.post("/reserve", endpoint="branches_reserve")
def reserve_branches():
    section = (request.form.getlist('tags') or [''])[0]
    section = create_model('_RequestModel', value=(str | None, None))(value=section).value
    section_card = list(str(section).split(','))
    draft = []
    while section_card:
        draft.append(section_card.pop(0).strip())
    data = ','.join(draft)
    requested = request.args.get('view', 'default')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('view=' + str(requested),))
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return jsonify({"result": "success"})
