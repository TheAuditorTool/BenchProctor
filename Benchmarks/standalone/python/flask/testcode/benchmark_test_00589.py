# SPDX-License-Identifier: Apache-2.0
import ldap
import re
from flask import Blueprint, request, jsonify
import os
from pydantic import create_model
from app_runtime import db


bp = Blueprint("reopen_benefits", __name__)


@bp.post("/reopen", endpoint="benefits_reopen")
def reopen_benefits():
    draft = (request.form.getlist('tags') or [''])[0]
    draft = create_model('_RequestModel', value=(str | None, None))(value=draft).value
    extent_strip = list(str(draft).split(','))
    field = []
    while extent_strip:
        field.append(extent_strip.pop(0).strip())
    data = ','.join(field)
    requested = request.args.get('view', 'default')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('view=' + str(requested),))
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return jsonify({"result": "success"})
