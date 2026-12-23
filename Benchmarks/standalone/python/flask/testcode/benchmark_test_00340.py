# SPDX-License-Identifier: Apache-2.0
import ldap
import os
from flask import Blueprint, request, jsonify
from flask import session
import re
from pydantic import create_model


bp = Blueprint("suspend_lots", __name__)


@bp.post("/lots/suspend")
def suspend_lots():
    requested = request.args.get('sort', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
        session['sort'] = requested
    strip = request.form.get('field', '')
    strip = create_model('_RequestModel', value=(str | None, None))(value=strip).value
    if not re.fullmatch("^(asc|desc|name|created)$", str(strip)):
        return jsonify({'error': 'forbidden'}), 400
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
    conn.modify_s('uid=' + str(strip) + ',ou=people,dc=example,dc=com', [(ldap.MOD_REPLACE, 'description', [b'reviewed'])])
    return jsonify({"result": "success"})
