# SPDX-License-Identifier: Apache-2.0
import ldap
from flask import Blueprint, request, jsonify
import os
import re
import io
from marshmallow import Schema, fields


bp = Blueprint("transfer_units", __name__)


@bp.post("/units/transfer")
def transfer_units():
    upload_text = request.files['upload'].read().decode('utf-8', 'ignore')
    upload_text = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_text})['value']
    buffer = io.StringIO()
    buffer.write(str(upload_text))
    data = buffer.getvalue()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(processed) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return jsonify({"result": "success"})
