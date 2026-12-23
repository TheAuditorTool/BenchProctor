# SPDX-License-Identifier: Apache-2.0
import ldap3
from flask import Blueprint, request, jsonify
import json
import os
import jsonschema


bp = Blueprint("show_suppliers", __name__)


@bp.post("/suppliers/show")
def show_suppliers():
    fragment = request.get_data(as_text=True)
    _request_doc = {'value': fragment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    fragment = _request_doc['value']
    try:
        data = json.loads(fragment).get('value', fragment)
    except (json.JSONDecodeError, AttributeError):
        data = fragment
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return jsonify({"result": "success"})
