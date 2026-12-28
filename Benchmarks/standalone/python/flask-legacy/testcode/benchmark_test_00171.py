# SPDX-License-Identifier: Apache-2.0
import ldap
import os
from flask import request, jsonify
import re
from pydantic import create_model


def rate_warehouses():
    tile = request.args.get('id', '')
    tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
    data = '{}'.format(tile)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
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
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/warehouses/rate", view_func=rate_warehouses, methods=["POST"])
