# SPDX-License-Identifier: Apache-2.0
import ldap
import os
import re
from flask import Blueprint, jsonify
import jsonschema


bp = Blueprint("rank_assets", __name__)


@bp.post("/rank/<path:path_param>", endpoint="assets_rank")
def rank_assets(path_param):
    extent_page = path_param
    _request_doc = {'value': extent_page}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    extent_page = _request_doc['value']
    combine_page = lambda field: field.strip()
    data = combine_page(extent_page)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$", data):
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
