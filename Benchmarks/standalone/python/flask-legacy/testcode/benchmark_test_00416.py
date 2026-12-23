# SPDX-License-Identifier: Apache-2.0
import ldap3
import re
from flask import request, jsonify
from flask import session
import os
import jsonschema


class RegisterExtent:
    def __init__(self, remark):
        self._raw = remark
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def finalize_facilities():
    requested = request.args.get('view', 'default')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    session['view'] = requested
    part_record = request.get_data(as_text=True)
    _request_doc = {'value': part_record}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    part_record = _request_doc['value']
    data = RegisterExtent(part_record).value
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return jsonify({"result": "success"})
