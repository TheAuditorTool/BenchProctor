# SPDX-License-Identifier: Apache-2.0
import ldap3
import re
from flask import Blueprint, request, jsonify
import os
import jsonschema


bp = Blueprint("list_portfolios", __name__)


@bp.post("/list", endpoint="portfolios_list")
def list_portfolios():
    section = request.get_data(as_text=True)
    _request_doc = {'value': section}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    section = _request_doc['value']
    data = ' '.join(str(section).split())
    if not re.fullmatch("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return jsonify({"result": "success"})
