# SPDX-License-Identifier: Apache-2.0
import ldap3
import re
from flask import Blueprint, request, jsonify
from flask import session
import os
import jsonschema


class BulletinRecord:
    def __init__(self, listing):
        self._raw = listing
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("reassign_warehouses", __name__)


@bp.post("/warehouses/reassign")
def reassign_warehouses():
    requested = request.args.get('view', 'default')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    session['view'] = requested
    memo_part = request.get_data(as_text=True)
    _request_doc = {'value': memo_part}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    memo_part = _request_doc['value']
    data = BulletinRecord(memo_part).value
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return jsonify({"result": "success"})
