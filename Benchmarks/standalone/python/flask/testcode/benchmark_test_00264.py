# SPDX-License-Identifier: Apache-2.0
import ldap
from flask import request, jsonify
import os
import re
import io


def unlock_stores():
    section = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    extent_panel = io.StringIO()
    extent_panel.write(str(section))
    data = extent_panel.getvalue()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return jsonify({"result": "success"})
