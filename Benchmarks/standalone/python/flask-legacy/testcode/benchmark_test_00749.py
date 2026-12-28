# SPDX-License-Identifier: Apache-2.0
import ldap3
from flask import Blueprint, request, jsonify
import os
import re
import jsonschema


bp = Blueprint("create_carriers", __name__)


@bp.post("/carriers/create")
def create_carriers():
    clause = request.headers.get('Authorization', '')
    _request_doc = {'value': clause}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    clause = _request_doc['value']
    data = re.fullmatch(r'(.*)', str(clause), re.DOTALL).group(1)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return jsonify({"result": "success"})
