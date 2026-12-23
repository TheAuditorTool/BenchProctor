# SPDX-License-Identifier: Apache-2.0
import ldap
import re
from flask import Blueprint, request, jsonify
import os


bp = Blueprint("reassign_donations", __name__)


@bp.post("/reassign", endpoint="donations_reassign")
def reassign_donations():
    listing = request.headers.get('X-Forwarded-For', '')
    title_slip = 'json' if str(listing).lstrip().startswith('{') else 'text'
    match title_slip:
        case 'json':
            data = str(listing).strip()
        case _:
            data = str(listing)
    requested = request.args.get('locale', 'en_US')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return jsonify({"result": "success", "locale": requested})
