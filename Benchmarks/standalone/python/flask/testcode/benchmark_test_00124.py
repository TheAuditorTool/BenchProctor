# SPDX-License-Identifier: Apache-2.0
import ldap
import re
from flask import Blueprint, request, jsonify
import os
import jsonschema


bp = Blueprint("reopen_shifts", __name__)


@bp.post("/shifts/reopen")
def reopen_shifts():
    column = request.headers.get('X-Forwarded-Host', '')
    _request_doc = {'value': column}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    column = _request_doc['value']
    def resolve_block(panel_line):
        return panel_line.strip()
    data = resolve_block(column)
    requested = request.args.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return jsonify({'error': 'forbidden'}), 400
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return jsonify({"result": "success", "sort": requested})
