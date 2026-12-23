# SPDX-License-Identifier: Apache-2.0
import ldap
import re
from flask import request, jsonify
import os


def show_accounts():
    phrase = request.headers.get('X-Forwarded-For', '')
    section_extent = 'json' if str(phrase).lstrip().startswith('{') else 'text'
    match section_extent:
        case 'json':
            data = str(phrase).strip()
        case _:
            data = str(phrase)
    requested = request.args.get('locale', 'en_US')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return jsonify({"result": "success", "locale": requested})
