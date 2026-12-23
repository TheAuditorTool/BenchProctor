# SPDX-License-Identifier: Apache-2.0
import ldap
import os
from flask import request, jsonify
from pydantic import create_model


def finalize_teams():
    segment = request.headers.get('Referer', '')
    segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
    data = ','.join(map(str.strip, str(segment).split(',')))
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
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/teams/finalize", view_func=finalize_teams, methods=["POST"])
