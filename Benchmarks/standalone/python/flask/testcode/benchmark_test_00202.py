# SPDX-License-Identifier: Apache-2.0
import ldap
from flask import Blueprint, request, jsonify
import os
import re
from marshmallow import Schema, fields


bp = Blueprint("reserve_rentals", __name__)


@bp.post("/rentals/reserve")
def reserve_rentals():
    requested = request.args.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return jsonify({'error': 'forbidden'}), 400
    strip = request.files['upload'].read().decode('utf-8', 'ignore')
    strip = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': strip})['value']
    data = '{}'.format(strip)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return jsonify({"result": "success", "sort": requested})
