# SPDX-License-Identifier: Apache-2.0
import ldap
import os
from dataclasses import dataclass
from flask import request, jsonify
import jsonschema


@dataclass
class FolioColumn:
    payload: str
    content_type: str = 'text/plain'

def merge_pledges():
    tile = request.headers.get('Accept', '')
    _request_doc = {'value': tile}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tile = _request_doc['value']
    posting_column = FolioColumn(payload=tile)
    data = posting_column.payload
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
