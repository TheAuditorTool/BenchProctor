# SPDX-License-Identifier: Apache-2.0
import ldap
from flask import Blueprint, request, jsonify
import os
import re
from pydantic import Field, ValidationError, create_model
from marshmallow import Schema, fields


bp = Blueprint("review_rewards", __name__)


@bp.post("/rewards/review")
def review_rewards():
    requested = request.args.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return jsonify({'error': 'forbidden'}), 400
    field = request.files['upload'].read().decode('utf-8', 'ignore')
    field = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field})['value']
    data = '{}'.format(field)
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.#%\\-]+$")))(value=str(data))
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return jsonify({"result": "success", "sort": requested})
