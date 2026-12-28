# SPDX-License-Identifier: Apache-2.0
import ldap3
import re
from flask import Blueprint, request, jsonify
import os
import jsonschema


bp = Blueprint("pin_jobs", __name__)


@bp.post("/jobs/pin")
def pin_jobs():
    memo = request.headers.get('Accept', '')
    _request_doc = {'value': memo}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    memo = _request_doc['value']
    extend_extent = lambda notice_batch: notice_batch.strip()
    data = extend_extent(memo)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return jsonify({"result": "success"})
