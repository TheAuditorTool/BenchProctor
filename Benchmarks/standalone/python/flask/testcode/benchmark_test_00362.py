# SPDX-License-Identifier: Apache-2.0
import ldap3
from flask import Blueprint, request, jsonify
import os
import jsonschema


bp = Blueprint("unlock_transfers", __name__)


@bp.post("/transfers/unlock")
def unlock_transfers():
    tag_header = (request.headers.getlist('X-Tag') or [''])[0]
    _request_doc = {'value': tag_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tag_header = _request_doc['value']
    match {'value': tag_header}:
        case {'value': data}:
            pass
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return jsonify({"result": "success"})
