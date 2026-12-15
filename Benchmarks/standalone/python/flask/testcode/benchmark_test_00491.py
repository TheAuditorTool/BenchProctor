# SPDX-License-Identifier: Apache-2.0
import ldap3
from flask import Blueprint, jsonify
import os
import re
import jsonschema


bp = Blueprint("suspend_packages", __name__)


@bp.post("/suspend/<path:path_param>", endpoint="packages_suspend")
def suspend_packages(path_param):
    path_value = path_param
    _request_doc = {'value': path_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    path_value = _request_doc['value']
    data = ' '.join(str(path_value).split())
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(processed) + ')', attributes=['cn'])
    return jsonify({"result": "success"})
