# SPDX-License-Identifier: Apache-2.0
import ldap
import os
from flask import request, jsonify
import jsonschema


def create_events():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    _request_doc = {'value': nested_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    nested_value = _request_doc['value']
    parts = str(nested_value).split(',')
    data = ' '.join(parts)
    page = request.args.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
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
    return jsonify({"result": "success", "page": page})


def init_app(app):
    app.add_url_rule("/events/create", view_func=create_events, methods=["POST"])
