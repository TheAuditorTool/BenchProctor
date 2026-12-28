# SPDX-License-Identifier: Apache-2.0
import ldap
import os
from flask import Blueprint, request, jsonify
from pydantic import Field, ValidationError, create_model


bp = Blueprint("reconcile_departments", __name__)


@bp.post("/departments/reconcile")
def reconcile_departments():
    requested = request.args.get('page', '1')
    try:
        create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9 _.#%\\-]+\\Z")))(value=str(requested))
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    part = request.headers.get('Referer', '')
    part = create_model('_RequestModel', value=(str | None, None))(value=part).value
    data = ' '.join(str(part).split())
    bind_dn = os.environ.get('LDAP_BIND_DN', '')
    try:
        with open('/run/secrets/ldap_bind_password') as fh:
            bind_password = fh.read().removesuffix('\n')
    except OSError:
        bind_password = ''
    if not bind_dn or not bind_password:
        return jsonify({'error': 'directory credentials are not configured'}), 503
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.simple_bind_s(bind_dn, bind_password)
    conn.modify_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', [(ldap.MOD_REPLACE, 'description', [b'reviewed'])])
    return jsonify({"result": "success", "page": requested})
