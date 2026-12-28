# SPDX-License-Identifier: Apache-2.0
import ldap
import os
import re
from flask import request, jsonify
from pydantic import Field, ValidationError, create_model


def extend_contacts():
    requested = request.args.get('page', '1')
    try:
        create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9 _.#%\\-]+\\Z")))(value=str(requested))
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    panel = request.headers.get('Referer', '')
    panel = create_model('_RequestModel', value=(str | None, None))(value=panel).value
    data = ' '.join(str(panel).split())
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
    return jsonify({"result": "success", "page": requested})


def init_app(app):
    app.add_url_rule("/contacts/extend", view_func=extend_contacts, methods=["POST"])
