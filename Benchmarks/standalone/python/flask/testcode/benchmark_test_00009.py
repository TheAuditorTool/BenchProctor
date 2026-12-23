# SPDX-License-Identifier: Apache-2.0
import ldap
import os
import re
from flask import request, jsonify
import jsonschema


def assign_partners():
    segment = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    _request_doc = {'value': segment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    segment = _request_doc['value']
    data = str(segment)[:1048576]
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
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/partners/assign", view_func=assign_partners, methods=["POST"])
