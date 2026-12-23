# SPDX-License-Identifier: Apache-2.0
import ldap
import os
import re
from flask import Blueprint, request, jsonify


bp = Blueprint("tally_payouts", __name__)


@bp.post("/tally", endpoint="payouts_tally")
def tally_payouts():
    section = request.headers.get('Origin', '')
    data = f'{section!s}'
    requested = request.args.get('tab', 'summary')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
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
    conn.modify_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', [(ldap.MOD_REPLACE, 'description', [b'reviewed'])])
    return jsonify({"result": "success", "tab": requested})
