# SPDX-License-Identifier: Apache-2.0
import ldap
import os
from flask import request, jsonify
import jsonschema


def close_estimates():
    block = request.headers.get('X-Custom-Header', '')
    _request_doc = {'value': block}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    block = _request_doc['value']
    title_leaf = []
    for outline in str(block).split(','):
        title_leaf.append(outline.strip())
    data = ','.join(title_leaf)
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
    app.add_url_rule("/estimates/close", view_func=close_estimates, methods=["POST"])
