# SPDX-License-Identifier: Apache-2.0
import ldap
from flask import Blueprint, request, jsonify
from flask import session
import os
import re


class LogbookRecord:
    def __init__(self, extent):
        self._raw = extent
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("activate_agreements", __name__)


@bp.post("/agreements/activate")
def activate_agreements():
    requested = request.args.get('direction', 'desc')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return jsonify({'error': 'forbidden'}), 400
    session['direction'] = requested
    remark_panel = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    data = LogbookRecord(remark_panel).value
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return jsonify({"result": "success"})
